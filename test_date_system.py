"""测试日期系统：跨日推进 currentWeek + streak 累计与重置 + 本周完成统计"""
from playwright.sync_api import sync_playwright
import json

BASE = 'http://localhost:8000/index.html'

def get_state(page):
    return page.evaluate("JSON.parse(localStorage.getItem('lifepilot-state-v1') || '{}')")

def set_state(page, state):
    page.evaluate(f"localStorage.setItem('lifepilot-state-v1', {json.dumps(json.dumps(state, ensure_ascii=False))})")

def make_plan(plan_id, goal, total_weeks, start_date, current_week=1, completed_subtasks=0):
    """构造一个测试计划，第一个里程碑的第一个子任务为 active"""
    sub_tasks = []
    for i in range(3):
        sub_tasks.append({
            'id': f'{plan_id}-s{i}', 'title': f'步骤{i+1}',
            'status': 'active' if i == 0 else 'locked',
            'hint': '', 'completedAt': None
        })
    # 标记已完成的子任务（带 completedAt）
    for i in range(completed_subtasks):
        sub_tasks[i]['status'] = 'done'
        sub_tasks[i]['completedAt'] = 1749000000000  # 假时间戳
    if completed_subtasks < 3:
        sub_tasks[completed_subtasks]['status'] = 'active'

    return {
        'id': plan_id,
        'name': '测试计划',
        'icon': 'briefcase',
        'currentWeek': current_week,
        'totalWeeks': total_weeks,
        'progressPercent': 0,
        'accent': 'var(--color-primary)',
        'iconBg': 'var(--color-primary-100)',
        'iconColor': 'var(--color-primary)',
        'chipBg': 'var(--color-primary-100)',
        'chipColor': 'var(--color-primary-600)',
        'todayTaskTitle': '今日任务',
        'meta': {'goal': goal, 'startDate': start_date, 'lastAdvancedDate': start_date, 'createdAt': 1749000000000},
        'phases': [{
            'name': '阶段1',
            'milestones': [{
                'weekLabel': '第1周', 'title': '里程碑1', 'desc': '',
                'status': 'active', 'subTasks': sub_tasks
            }]
        }]
    }

def make_user(streak, last_check_in):
    return {
        'name': '测试', 'streak': streak, 'tags': [],
        'lastCheckInDate': last_check_in, 'totalCheckIns': 0,
        'joinedDate': '2026-06-01'
    }

def fmt_date(d):
    """d 是 datetime.date"""
    return d.strftime('%Y-%m-%d')


# === 测试用例 ===
import datetime
TODAY = datetime.date.today()
YESTERDAY = TODAY - datetime.timedelta(days=1)
TWO_DAYS_AGO = TODAY - datetime.timedelta(days=2)
TWO_WEEKS_AGO = TODAY - datetime.timedelta(days=14)

def test_advance_week(page):
    """用例1：计划 startDate 是 14 天前，totalWeeks=12，启动后 currentWeek 应推进到 3"""
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.evaluate("localStorage.clear()")

    state = {
        'onboarded': True,
        'identityTags': [],
        'user': make_user(0, None),
        'activePlanId': 'p1',
        'plans': [make_plan('p1', 'career', 12, fmt_date(TWO_WEEKS_AGO), current_week=1)],
        'chatMessages': [], 'reflections': [], 'ui': {'dark': False}
    }
    set_state(page, state)
    page.goto(BASE)  # 不带 fresh 参数，正常加载
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(800)  # 等 onMounted 跑完

    state2 = get_state(page)
    plan = state2['plans'][0]
    print(f"[Case 1] 跨日推进：startDate={fmt_date(TWO_WEEKS_AGO)}, totalWeeks=12")
    print(f"  → currentWeek: 1 → {plan['currentWeek']} (期望 3)")
    print(f"  → lastAdvancedDate: {plan['meta'].get('lastAdvancedDate')}")
    assert plan['currentWeek'] == 3, f"currentWeek 应推进到 3, 实际 {plan['currentWeek']}"
    print("[Case 1] PASS\n")
    return True


def test_streak_increment(page):
    """用例2：lastCheckInDate 是昨天，今天完成打卡 → streak +1"""
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.evaluate("localStorage.clear()")

    state = {
        'onboarded': True, 'identityTags': [],
        'user': make_user(streak=5, last_check_in=fmt_date(YESTERDAY)),
        'activePlanId': 'p1',
        'plans': [make_plan('p1', 'career', 12, fmt_date(TODAY), current_week=1)],
        'chatMessages': [], 'reflections': [], 'ui': {'dark': False}
    }
    set_state(page, state)
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(800)

    # 进 TaskView 完成所有步骤 + 提交反思
    page.click('[data-tab-key="task"]')
    page.wait_for_timeout(500)

    # 点击所有 active 步骤（点击事件绑在 .step-checkbox 上）
    for _ in range(5):
        active_checkbox = page.locator('.step-card--highlight .step-checkbox').first
        if active_checkbox.count() == 0:
            break
        active_checkbox.click()
        page.wait_for_timeout(300)

    # 关闭庆祝弹窗（如果有）
    celeb_btn = page.locator('.celebration-overlay button:has-text("写小结")').first
    if celeb_btn.count() > 0:
        celeb_btn.click()
        page.wait_for_timeout(500)

    # 提交反思
    ta = page.locator('textarea').first
    if ta.count() > 0:
        ta.fill('今天感觉很棒')
        page.locator('button:has-text("提交")').first.click()
        page.wait_for_timeout(800)

    state2 = get_state(page)
    user = state2['user']
    print(f"[Case 2] streak 累计：昨日 streak=5, lastCheckIn={fmt_date(YESTERDAY)}")
    print(f"  → streak: 5 → {user['streak']} (期望 6)")
    print(f"  → lastCheckInDate: {user['lastCheckInDate']} (期望 {fmt_date(TODAY)})")
    print(f"  → totalCheckIns: 0 → {user['totalCheckIns']} (期望 1)")
    assert user['streak'] == 6, f"streak 应为 6, 实际 {user['streak']}"
    assert user['lastCheckInDate'] == fmt_date(TODAY), f"lastCheckInDate 应为今天, 实际 {user['lastCheckInDate']}"
    assert user['totalCheckIns'] == 1, f"totalCheckIns 应为 1, 实际 {user['totalCheckIns']}"
    print("[Case 2] PASS\n")
    return True


def test_streak_reset(page):
    """用例3：lastCheckInDate 是 2 天前，启动后 streak 应归零"""
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.evaluate("localStorage.clear()")

    state = {
        'onboarded': True, 'identityTags': [],
        'user': make_user(streak=10, last_check_in=fmt_date(TWO_DAYS_AGO)),
        'activePlanId': 'p1',
        'plans': [make_plan('p1', 'career', 12, fmt_date(TODAY), current_week=1)],
        'chatMessages': [], 'reflections': [], 'ui': {'dark': False}
    }
    set_state(page, state)
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(800)

    state2 = get_state(page)
    user = state2['user']
    print(f"[Case 3] streak 重置：streak=10, lastCheckIn={fmt_date(TWO_DAYS_AGO)} (既非今天也非昨天)")
    print(f"  → streak: 10 → {user['streak']} (期望 0)")
    assert user['streak'] == 0, f"streak 应归零, 实际 {user['streak']}"
    print("[Case 3] PASS\n")
    return True


def test_streak_break_chain(page):
    """用例4：streak=0、lastCheckIn=null（新用户）首次打卡 → streak=1"""
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.evaluate("localStorage.clear()")

    state = {
        'onboarded': True, 'identityTags': [],
        'user': make_user(streak=0, last_check_in=None),
        'activePlanId': 'p1',
        'plans': [make_plan('p1', 'career', 12, fmt_date(TODAY), current_week=1)],
        'chatMessages': [], 'reflections': [], 'ui': {'dark': False}
    }
    set_state(page, state)
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(800)

    page.click('[data-tab-key="task"]')
    page.wait_for_timeout(500)
    for _ in range(5):
        s = page.locator('.step-card--highlight .step-checkbox').first
        if s.count() == 0: break
        s.click()
        page.wait_for_timeout(300)

    # 关闭庆祝弹窗（如果有）
    celeb_btn = page.locator('.celebration-overlay button:has-text("写小结")').first
    if celeb_btn.count() > 0:
        celeb_btn.click()
        page.wait_for_timeout(500)

    ta = page.locator('textarea').first
    if ta.count() > 0:
        ta.fill('第一次打卡')
        page.locator('button:has-text("提交")').first.click()
        page.wait_for_timeout(800)

    state2 = get_state(page)
    user = state2['user']
    print(f"[Case 4] 新用户首次打卡：streak=0, lastCheckIn=null")
    print(f"  → streak: 0 → {user['streak']} (期望 1)")
    print(f"  → totalCheckIns: 0 → {user['totalCheckIns']} (期望 1)")
    assert user['streak'] == 1, f"streak 应为 1, 实际 {user['streak']}"
    assert user['totalCheckIns'] == 1
    print("[Case 4] PASS\n")
    return True


def test_double_checkin_no_double_count(page):
    """用例5：今天已打卡，再次提交反思 → streak 不变, totalCheckIns 不变"""
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.evaluate("localStorage.clear()")

    state = {
        'onboarded': True, 'identityTags': [],
        'user': make_user(streak=3, last_check_in=fmt_date(TODAY)),  # 今天已打过卡
        'activePlanId': 'p1',
        'plans': [make_plan('p1', 'career', 12, fmt_date(TODAY), current_week=1)],
        'chatMessages': [], 'reflections': [], 'ui': {'dark': False}
    }
    state['user']['totalCheckIns'] = 3
    set_state(page, state)
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(800)

    page.click('[data-tab-key="task"]')
    page.wait_for_timeout(500)
    for _ in range(5):
        s = page.locator('.step-card--highlight .step-checkbox').first
        if s.count() == 0: break
        s.click()
        page.wait_for_timeout(300)

    # 关闭庆祝弹窗（如果有）
    celeb_btn = page.locator('.celebration-overlay button:has-text("写小结")').first
    if celeb_btn.count() > 0:
        celeb_btn.click()
        page.wait_for_timeout(500)

    ta = page.locator('textarea').first
    if ta.count() > 0:
        ta.fill('再写一次')
        page.locator('button:has-text("提交")').first.click()
        page.wait_for_timeout(800)

    state2 = get_state(page)
    user = state2['user']
    print(f"[Case 5] 今日已打卡，再次提交：streak=3, totalCheckIns=3, lastCheckIn={fmt_date(TODAY)}")
    print(f"  → streak: {user['streak']} (期望 3, 不变)")
    print(f"  → totalCheckIns: {user['totalCheckIns']} (期望 3, 不变)")
    assert user['streak'] == 3, f"streak 应保持 3, 实际 {user['streak']}"
    assert user['totalCheckIns'] == 3, f"totalCheckIns 应保持 3, 实际 {user['totalCheckIns']}"
    print("[Case 5] PASS\n")
    return True


with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    ctx = browser.new_context(viewport={'width': 390, 'height': 844})
    page = ctx.new_page()

    results = []
    for name, fn in [
        ('跨日推进 currentWeek', test_advance_week),
        ('streak 累计（昨日→今日）', test_streak_increment),
        ('streak 重置（前天打卡）', test_streak_reset),
        ('新用户首次打卡 streak=1', test_streak_break_chain),
        ('今日重复打卡不重复计数', test_double_checkin_no_double_count),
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
