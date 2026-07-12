"""Phase 2 测试：计划管理 + 成就系统 + 数据导出/导入 + 诊断"""
from playwright.sync_api import sync_playwright
import json, datetime

BASE = 'http://localhost:8000/index.html'
TODAY = datetime.date.today()

def fmt_date(d):
    return d.strftime('%Y-%m-%d')

def get_state(page):
    return page.evaluate("JSON.parse(localStorage.getItem('lifepilot-state-v1') || '{}')")

def set_state(page, state):
    page.evaluate(f"localStorage.setItem('lifepilot-state-v1', {json.dumps(json.dumps(state, ensure_ascii=False))})")

def make_plan(pid, name, goal='career', archived=False, with_subtasks_done=False):
    sub_tasks = [
        {'id': f'{pid}-s0', 'title': '步骤1', 'status': 'active', 'hint': '', 'completedAt': None},
        {'id': f'{pid}-s1', 'title': '步骤2', 'status': 'locked', 'hint': '', 'completedAt': None}
    ]
    if with_subtasks_done:
        # 早起鸟：completedAt 在早上 7 点
        morning_ts = datetime.datetime.combine(TODAY, datetime.time(7, 30)).timestamp() * 1000
        sub_tasks[0]['status'] = 'done'
        sub_tasks[0]['completedAt'] = morning_ts
        sub_tasks[1]['status'] = 'active'
    return {
        'id': pid, 'name': name, 'icon': 'briefcase',
        'currentWeek': 1, 'totalWeeks': 12, 'progressPercent': 0,
        'accent': 'var(--color-primary)', 'iconBg': 'var(--color-primary-100)', 'iconColor': 'var(--color-primary)',
        'chipBg': 'var(--color-primary-100)', 'chipColor': 'var(--color-primary-600)',
        'todayTaskTitle': '步骤1',
        'archived': archived,
        'meta': {'goal': goal, 'startDate': fmt_date(TODAY), 'lastAdvancedDate': fmt_date(TODAY), 'createdAt': 1749000000000},
        'phases': [{
            'name': '阶段1',
            'milestones': [{
                'weekLabel': '第1周', 'title': '里程碑1', 'desc': '', 'status': 'active',
                'subTasks': sub_tasks
            }]
        }]
    }

def setup(page, state):
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.evaluate("localStorage.clear()")
    set_state(page, state)
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(800)
    page.click('[data-tab-key="profile"]')
    page.wait_for_timeout(500)


# === 测试用例 ===

def test_rename_plan(page):
    """用例1：重命名计划"""
    state = {
        'onboarded': True, 'identityTags': [],
        'user': {'name': '测试', 'streak': 0, 'tags': [], 'lastCheckInDate': None, 'totalCheckIns': 0, 'joinedDate': '2026-06-01'},
        'activePlanId': 'p1',
        'plans': [make_plan('p1', '旧名称')],
        'chatMessages': [], 'reflections': [], 'ui': {'dark': False}, 'errorLog': []
    }
    setup(page, state)

    # 点击第一个计划的菜单按钮
    page.locator('.plan-card .plan-action-btn').first.click()
    page.wait_for_timeout(300)
    # 点击重命名
    page.locator('.plan-menu-item:has-text("重命名")').click()
    page.wait_for_timeout(300)
    # 输入新名称
    page.locator('.rename-input').fill('新名称测试')
    page.locator('button:has-text("保存")').click()
    page.wait_for_timeout(500)

    state2 = get_state(page)
    assert state2['plans'][0]['name'] == '新名称测试', f"重命名失败, 实际: {state2['plans'][0]['name']}"
    print("[Case 1] 重命名计划: PASS")
    return True


def test_archive_plan(page):
    """用例2：归档计划后应从活跃列表消失，出现在已归档分区"""
    state = {
        'onboarded': True, 'identityTags': [],
        'user': {'name': '测试', 'streak': 0, 'tags': [], 'lastCheckInDate': None, 'totalCheckIns': 0, 'joinedDate': '2026-06-01'},
        'activePlanId': 'p1',
        'plans': [make_plan('p1', '计划A'), make_plan('p2', '计划B')],
        'chatMessages': [], 'reflections': [], 'ui': {'dark': False}, 'errorLog': []
    }
    setup(page, state)

    # 初始应有 2 个活跃计划卡片
    initial_count = page.locator('.plan-card:not(.archived-plan-card)').count()
    assert initial_count == 2, f"初始应有 2 个活跃计划, 实际 {initial_count}"

    # 归档第一个计划
    page.locator('.plan-card .plan-action-btn').first.click()
    page.wait_for_timeout(300)
    page.locator('.plan-menu-item:has-text("归档")').click()
    page.wait_for_timeout(500)

    # 验证 state
    state2 = get_state(page)
    archived_plan = next((p for p in state2['plans'] if p['id'] == 'p1'), None)
    assert archived_plan and archived_plan.get('archived') == True, "p1 应被标记为 archived"

    # 活跃计划数应减少
    active_count = page.locator('.plan-card:not(.archived-plan-card)').count()
    assert active_count == 1, f"归档后应有 1 个活跃计划, 实际 {active_count}"

    # 应出现已归档分区
    archived_section = page.locator('.archived-section')
    assert archived_section.count() == 1, "应显示已归档分区"

    # 展开已归档分区
    page.locator('.archived-toggle').click()
    page.wait_for_timeout(300)
    archived_cards = page.locator('.archived-plan-card')
    assert archived_cards.count() == 1, f"应有 1 个已归档计划, 实际 {archived_cards.count()}"

    print("[Case 2] 归档计划: PASS")
    return True


def test_delete_plan(page):
    """用例3：删除计划"""
    state = {
        'onboarded': True, 'identityTags': [],
        'user': {'name': '测试', 'streak': 0, 'tags': [], 'lastCheckInDate': None, 'totalCheckIns': 0, 'joinedDate': '2026-06-01'},
        'activePlanId': 'p1',
        'plans': [make_plan('p1', '计划A'), make_plan('p2', '计划B')],
        'chatMessages': [], 'reflections': [], 'ui': {'dark': False}, 'errorLog': []
    }
    setup(page, state)

    # 打开第一个计划的菜单
    page.locator('.plan-card .plan-action-btn').first.click()
    page.wait_for_timeout(300)
    # 点击删除
    page.locator('.plan-menu-item:has-text("删除")').click()
    page.wait_for_timeout(300)
    # 确认删除
    page.locator('button:has-text("确认删除")').click()
    page.wait_for_timeout(500)

    state2 = get_state(page)
    assert len(state2['plans']) == 1, f"删除后应剩 1 个计划, 实际 {len(state2['plans'])}"
    assert state2['plans'][0]['id'] == 'p2', f"剩余计划应为 p2, 实际 {state2['plans'][0]['id']}"

    print("[Case 3] 删除计划: PASS")
    return True


def test_move_priority(page):
    """用例4：调整优先级（上移/下移）"""
    state = {
        'onboarded': True, 'identityTags': [],
        'user': {'name': '测试', 'streak': 0, 'tags': [], 'lastCheckInDate': None, 'totalCheckIns': 0, 'joinedDate': '2026-06-01'},
        'activePlanId': 'p1',
        'plans': [make_plan('p1', '计划A'), make_plan('p2', '计划B')],
        'chatMessages': [], 'reflections': [], 'ui': {'dark': False}, 'errorLog': []
    }
    setup(page, state)

    # 初始顺序：p1, p2
    state1 = get_state(page)
    assert state1['plans'][0]['id'] == 'p1'

    # 下移 p1
    page.locator('.plan-card .plan-action-btn').first.click()
    page.wait_for_timeout(300)
    page.locator('.plan-menu-item:has-text("下移优先级")').click()
    page.wait_for_timeout(500)

    state2 = get_state(page)
    assert state2['plans'][0]['id'] == 'p2', f"下移后 p2 应在前, 实际 {state2['plans'][0]['id']}"
    assert state2['plans'][1]['id'] == 'p1', f"下移后 p1 应在后, 实际 {state2['plans'][1]['id']}"

    print("[Case 4] 调整优先级: PASS")
    return True


def test_export_data(page):
    """用例5：导出数据应触发文件下载"""
    state = {
        'onboarded': True, 'identityTags': [],
        'user': {'name': '测试', 'streak': 0, 'tags': [], 'lastCheckInDate': None, 'totalCheckIns': 0, 'joinedDate': '2026-06-01'},
        'activePlanId': 'p1',
        'plans': [make_plan('p1', '计划A')],
        'chatMessages': [], 'reflections': [], 'ui': {'dark': False}, 'errorLog': []
    }
    setup(page, state)

    # 监听下载事件（使用 with 语法）
    with page.expect_download() as download_info:
        page.locator('.settings-item:has-text("导出数据")').click()
    download = download_info.value

    assert download.suggested_filename.startswith('lifepilot-backup-'), f"文件名不正确: {download.suggested_filename}"
    assert download.suggested_filename.endswith('.json'), f"文件应为 JSON, 实际: {download.suggested_filename}"

    # 读取下载内容验证
    import tempfile, os
    with tempfile.NamedTemporaryFile(delete=False, suffix='.json') as f:
        path = f.name
    download.save_as(path)
    with open(path, 'r', encoding='utf-8') as f:
        content = f.read()
    os.unlink(path)

    parsed = json.loads(content)
    assert parsed.get('_version') == 'lifepilot-state-v1', "导出文件应包含 _version"
    assert parsed.get('_exportedAt'), "导出文件应包含 _exportedAt"
    assert len(parsed['plans']) == 1, "导出文件应包含 1 个计划"

    print("[Case 5] 导出数据: PASS")
    return True


def test_import_data(page):
    """用例6：导入数据应覆盖当前状态"""
    # 初始状态：1 个计划
    state = {
        'onboarded': True, 'identityTags': [],
        'user': {'name': '测试', 'streak': 0, 'tags': [], 'lastCheckInDate': None, 'totalCheckIns': 0, 'joinedDate': '2026-06-01'},
        'activePlanId': 'p1',
        'plans': [make_plan('p1', '计划A')],
        'chatMessages': [], 'reflections': [], 'ui': {'dark': False}, 'errorLog': []
    }
    setup(page, state)

    # 准备导入数据：2 个计划
    import_data = {
        'onboarded': True, 'identityTags': [],
        'user': {'name': '导入用户', 'streak': 5, 'tags': [], 'lastCheckInDate': None, 'totalCheckIns': 5, 'joinedDate': '2026-06-01'},
        'activePlanId': 'p1',
        'plans': [make_plan('p1', '导入计划A'), make_plan('p2', '导入计划B')],
        'chatMessages': [], 'reflections': [], 'ui': {'dark': False}, 'errorLog': []
    }

    # 通过 evaluate 调用 importData（绕过文件选择）
    result = page.evaluate(f"""
        () => {{
            const state = JSON.parse(localStorage.getItem('lifepilot-state-v1'));
            const app = document.getElementById('app').__vue_app__;
            return true;
        }}
    """)
    # 由于生产构建无法访问 Vue 实例，改为通过 UI 操作

    # 写入导入文件到临时路径，通过 input 上传
    import tempfile, os
    with tempfile.NamedTemporaryFile(delete=False, suffix='.json', mode='w', encoding='utf-8') as f:
        f.write(json.dumps(import_data, ensure_ascii=False))
        import_path = f.name

    try:
        # 点击导入
        page.locator('.settings-item:has-text("导入数据")').click()
        page.wait_for_timeout(300)
        # 上传文件
        page.locator('input[type="file"]').set_input_files(import_path)
        page.wait_for_timeout(500)
        # 确认覆盖
        page.locator('button:has-text("确认覆盖")').click()
        page.wait_for_timeout(800)
    finally:
        os.unlink(import_path)

    state2 = get_state(page)
    assert state2['user']['name'] == '导入用户', f"导入后用户名应为'导入用户', 实际 {state2['user']['name']}"
    assert len(state2['plans']) == 2, f"导入后应有 2 个计划, 实际 {len(state2['plans'])}"
    assert state2['plans'][0]['name'] == '导入计划A', f"计划名应更新, 实际 {state2['plans'][0]['name']}"

    print("[Case 6] 导入数据: PASS")
    return True


def test_diagnostic_panel(page):
    """用例7：诊断面板应显示存储大小和错误日志"""
    state = {
        'onboarded': True, 'identityTags': [],
        'user': {'name': '测试', 'streak': 0, 'tags': [], 'lastCheckInDate': None, 'totalCheckIns': 0, 'joinedDate': '2026-06-01'},
        'activePlanId': 'p1',
        'plans': [make_plan('p1', '计划A')],
        'chatMessages': [], 'reflections': [], 'ui': {'dark': False},
        'errorLog': [
            {'time': '2026-07-12T10:00:00.000Z', 'context': 'test', 'message': '测试错误', 'stack': ''}
        ]
    }
    setup(page, state)

    # 点击关于
    page.locator('.settings-item:has-text("关于")').click()
    page.wait_for_timeout(300)
    # 点击查看诊断信息
    page.locator('button:has-text("查看诊断信息")').click()
    page.wait_for_timeout(300)

    # 应显示诊断面板
    diag = page.locator('.diagnostic-content')
    assert diag.count() == 1, "应显示诊断面板"

    text = diag.inner_text()
    assert '本地存储大小' in text, "应显示本地存储大小"
    assert '计划总数' in text, "应显示计划总数"
    assert '错误日志条数' in text, "应显示错误日志条数"
    assert '测试错误' in text, "应显示错误日志内容"

    print("[Case 7] 诊断面板: PASS")
    return True


def test_early_bird_achievement(page):
    """用例8：早起鸟成就（6-9 点完成任务）"""
    state = {
        'onboarded': True, 'identityTags': [],
        'user': {'name': '测试', 'streak': 0, 'tags': [], 'lastCheckInDate': None, 'totalCheckIns': 0, 'joinedDate': '2026-06-01'},
        'activePlanId': 'p1',
        'plans': [make_plan('p1', '计划A', with_subtasks_done=True)],
        'chatMessages': [], 'reflections': [], 'ui': {'dark': False}, 'errorLog': []
    }
    setup(page, state)

    # 查找早起鸟徽章
    badges = page.locator('.badge-item')
    found_early_bird = False
    early_bird_earned = False
    for i in range(badges.count()):
        text = badges.nth(i).inner_text()
        if '早起鸟' in text:
            found_early_bird = True
            # 检查是否已解锁（不带进度数字）
            if '早起鸟' == text.strip() or '早起鸟' in text and '(' not in text:
                early_bird_earned = True
            break

    assert found_early_bird, "应存在早起鸟徽章"
    assert early_bird_earned, f"早起鸟应已解锁（6-9点完成任务）, 徽章文字: {text}"

    print("[Case 8] 早起鸟成就: PASS")
    return True


def test_direction_master_achievement(page):
    """用例9：方向大师成就（3 种不同 goal 类型）"""
    state = {
        'onboarded': True, 'identityTags': [],
        'user': {'name': '测试', 'streak': 0, 'tags': [], 'lastCheckInDate': None, 'totalCheckIns': 0, 'joinedDate': '2026-06-01'},
        'activePlanId': 'p1',
        'plans': [
            make_plan('p1', '职业计划', goal='career'),
            make_plan('p2', '健康计划', goal='health'),
            make_plan('p3', '学习计划', goal='learning')
        ],
        'chatMessages': [], 'reflections': [], 'ui': {'dark': False}, 'errorLog': []
    }
    setup(page, state)

    badges = page.locator('.badge-item')
    found_direction_master = False
    direction_master_earned = False
    for i in range(badges.count()):
        text = badges.nth(i).inner_text()
        if '方向大师' in text:
            found_direction_master = True
            if '(' not in text:
                direction_master_earned = True
            break

    assert found_direction_master, "应存在方向大师徽章"
    assert direction_master_earned, f"方向大师应已解锁（3 种 goal）, 徽章文字: {text}"

    print("[Case 9] 方向大师成就: PASS")
    return True


with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    ctx = browser.new_context(viewport={'width': 390, 'height': 844}, accept_downloads=True)
    page = ctx.new_page()

    results = []
    for name, fn in [
        ('重命名计划', test_rename_plan),
        ('归档计划', test_archive_plan),
        ('删除计划', test_delete_plan),
        ('调整优先级', test_move_priority),
        ('导出数据', test_export_data),
        ('导入数据', test_import_data),
        ('诊断面板', test_diagnostic_panel),
        ('早起鸟成就', test_early_bird_achievement),
        ('方向大师成就', test_direction_master_achievement),
    ]:
        try:
            ok = fn(page)
            results.append((name, ok))
        except AssertionError as e:
            print(f"[{name}] FAIL: {e}\n")
            results.append((name, False))
        except Exception as e:
            print(f"[{name}] ERROR: {type(e).__name__}: {e}\n")
            results.append((name, False))

    browser.close()
    print("=" * 60)
    for name, ok in results:
        print(f"  {'✓' if ok else '✗'} {name}")
    print("=" * 60)
    print("ALL PASS" if all(r[1] for r in results) else "SOME FAILED")
