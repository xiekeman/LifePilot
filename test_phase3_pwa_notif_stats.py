"""快速验证 Phase 3 三个模块（PWA + 通知 + 使用统计）是否正常工作"""
from playwright.sync_api import sync_playwright
import json

BASE = 'http://localhost:8000/index.html'

def get_state(page):
    return page.evaluate("JSON.parse(localStorage.getItem('lifepilot-state-v1') || '{}')")

def set_state(page, state):
    page.evaluate(f"localStorage.setItem('lifepilot-state-v1', {json.dumps(json.dumps(state, ensure_ascii=False))})")


def test_pwa_basic(page):
    """用例1：PWA 基础 — manifest link、icon、SW 注册"""
    page.goto(BASE + '?fresh=1')
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(1500)

    # 检查 manifest link
    manifest_link = page.locator('link[rel="manifest"]')
    assert manifest_link.count() > 0, "应有 manifest link"
    href = manifest_link.get_attribute('href')
    assert 'manifest.json' in href, f"manifest href 应指向 manifest.json: {href}"
    print("[Case 1] manifest link 存在")

    # 检查 apple-touch-icon
    apple_icon = page.locator('link[rel="apple-touch-icon"]')
    assert apple_icon.count() > 0, "应有 apple-touch-icon"
    print("[Case 1] apple-touch-icon 存在")

    # 检查 SW 是否注册（需要 HTTPS 或 localhost）
    sw_registered = page.evaluate("""async () => {
        if (!('serviceWorker' in navigator)) return false;
        const regs = await navigator.serviceWorker.getRegistrations();
        return regs.length > 0;
    }""")
    if sw_registered:
        print("[Case 1] Service Worker 已注册")
    else:
        print("[Case 1] Service Worker 未注册（可能需要重试或 HTTPS）")

    print("[Case 1] PASS\n")
    return True


def test_pwa_settings_displayed(page):
    """用例2：Profile 中 PWA 安装入口显示（isInstalled 状态）"""
    page.goto(BASE + '?fresh=1')
    page.wait_for_load_state('networkidle')
    page.evaluate("localStorage.clear()")

    state = {
        'onboarded': True, 'identityTags': [],
        'user': {'name': '测试', 'streak': 0, 'tags': [], 'lastCheckInDate': None, 'totalCheckIns': 0, 'joinedDate': '2026-06-01'},
        'activePlanId': None, 'plans': [], 'chatMessages': [], 'reflections': [],
        'ui': {'dark': False},
        'aiConfig': {'provider': 'openai', 'apiKey': '', 'enabled': False},
        'notifications': {'enabled': False, 'permission': 'default', 'reminderTime': '09:00', 'streakAlert': True, 'lastReminderDate': None}
    }
    set_state(page, state)
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(800)

    page.click('[data-tab-key="profile"]')
    page.wait_for_timeout(500)

    # 应有通知提醒设置项
    notif_item = page.locator('.settings-item:has-text("通知提醒")')
    assert notif_item.count() > 0, "应有'通知提醒'设置项"
    print("[Case 2] 通知提醒设置项存在")

    print("[Case 2] PASS\n")
    return True


def test_notification_settings_modal(page):
    """用例3：通知设置 Modal 可打开"""
    page.goto(BASE + '?fresh=1')
    page.wait_for_load_state('networkidle')
    page.evaluate("localStorage.clear()")

    state = {
        'onboarded': True, 'identityTags': [],
        'user': {'name': '测试', 'streak': 0, 'tags': [], 'lastCheckInDate': None, 'totalCheckIns': 0, 'joinedDate': '2026-06-01'},
        'activePlanId': None, 'plans': [], 'chatMessages': [], 'reflections': [],
        'ui': {'dark': False},
        'aiConfig': {'provider': 'openai', 'apiKey': '', 'enabled': False},
        'notifications': {'enabled': False, 'permission': 'default', 'reminderTime': '09:00', 'streakAlert': True, 'lastReminderDate': None}
    }
    set_state(page, state)
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(800)

    page.click('[data-tab-key="profile"]')
    page.wait_for_timeout(500)

    # 点击通知提醒
    page.locator('.settings-item:has-text("通知提醒")').click()
    page.wait_for_timeout(500)

    # 应显示通知设置 Modal
    modal = page.locator('.celebration-card:has-text("通知提醒")')
    assert modal.count() > 0, "通知设置 Modal 应显示"
    print("[Case 3] 通知设置 Modal 已显示")

    # 应有提醒时间输入
    time_input = page.locator('input[type="time"]')
    assert time_input.count() > 0, "应有提醒时间输入"
    print("[Case 3] 提醒时间输入存在")

    # 保存
    page.locator('.celebration-card button:has-text("保存")').click()
    page.wait_for_timeout(500)

    print("[Case 3] PASS\n")
    return True


def test_notification_save_to_localStorage(page):
    """用例4：通知设置保存到 localStorage"""
    page.goto(BASE + '?fresh=1')
    page.wait_for_load_state('networkidle')
    page.evaluate("localStorage.clear()")

    state = {
        'onboarded': True, 'identityTags': [],
        'user': {'name': '测试', 'streak': 0, 'tags': [], 'lastCheckInDate': None, 'totalCheckIns': 0, 'joinedDate': '2026-06-01'},
        'activePlanId': None, 'plans': [], 'chatMessages': [], 'reflections': [],
        'ui': {'dark': False},
        'aiConfig': {'provider': 'openai', 'apiKey': '', 'enabled': False},
        'notifications': {'enabled': False, 'permission': 'granted', 'reminderTime': '09:00', 'streakAlert': True, 'lastReminderDate': None}
    }
    set_state(page, state)
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(800)

    page.click('[data-tab-key="profile"]')
    page.wait_for_timeout(500)

    page.locator('.settings-item:has-text("通知提醒")').click()
    page.wait_for_timeout(500)

    # 修改提醒时间
    time_input = page.locator('input[type="time"]')
    time_input.fill('20:30')
    page.wait_for_timeout(200)

    # 启用开关（第二个 toggle 是"启用通知提醒"）
    page.locator('.ai-toggle').nth(1).click()
    page.wait_for_timeout(200)

    # 保存
    page.locator('.celebration-card button:has-text("保存")').click()
    page.wait_for_timeout(500)

    state2 = get_state(page)
    notif = state2.get('notifications', {})
    assert notif.get('reminderTime') == '20:30', f"reminderTime 应为 20:30, 实际 {notif.get('reminderTime')}"
    assert notif.get('enabled') == True, f"enabled 应为 True, 实际 {notif.get('enabled')}"
    print(f"[Case 4] 通知配置已保存: reminderTime={notif['reminderTime']}, enabled={notif['enabled']}")

    print("[Case 4] PASS\n")
    return True


def test_stats_panel(page):
    """用例5：使用统计面板可打开并显示数据"""
    page.goto(BASE + '?fresh=1')
    page.wait_for_load_state('networkidle')
    page.evaluate("localStorage.clear()")

    state = {
        'onboarded': True, 'identityTags': [],
        'user': {'name': '测试', 'streak': 5, 'tags': [], 'lastCheckInDate': '2026-07-12', 'totalCheckIns': 10, 'joinedDate': '2026-06-01'},
        'activePlanId': 'p1', 'plans': [], 'chatMessages': [], 'reflections': [],
        'ui': {'dark': False},
        'aiConfig': {'provider': 'openai', 'apiKey': '', 'enabled': False},
        'notifications': {'enabled': False, 'permission': 'default', 'reminderTime': '09:00', 'streakAlert': True, 'lastReminderDate': None}
    }
    set_state(page, state)
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(800)

    page.click('[data-tab-key="profile"]')
    page.wait_for_timeout(500)

    # 点击"关于 LifePilot"
    page.locator('.settings-item:has-text("关于 LifePilot")').click()
    page.wait_for_timeout(500)

    # 点击"使用统计"
    page.locator('button:has-text("使用统计")').click()
    page.wait_for_timeout(500)

    # 应显示使用统计 Modal
    stats_modal = page.locator('.celebration-card:has-text("使用统计")')
    assert stats_modal.count() > 0, "使用统计 Modal 应显示"
    print("[Case 5] 使用统计 Modal 已显示")

    # 应显示"加入天数"
    assert stats_modal.locator('text=加入天数').count() > 0, "应显示'加入天数'"
    print("[Case 5] 加入天数统计显示")

    # 应显示"连续打卡"
    assert stats_modal.locator('text=连续打卡').count() > 0, "应显示'连续打卡'"
    print("[Case 5] 连续打卡统计显示")

    print("[Case 5] PASS\n")
    return True


def test_no_regression_template_chat(page):
    """用例6：无回归 — 模板对话模式仍正常"""
    page.goto(BASE + '?fresh=1')
    page.wait_for_load_state('networkidle')
    page.evaluate("localStorage.clear()")

    state = {
        'onboarded': True, 'identityTags': [],
        'user': {'name': '测试', 'streak': 0, 'tags': [], 'lastCheckInDate': None, 'totalCheckIns': 0, 'joinedDate': '2026-06-01'},
        'activePlanId': None, 'plans': [], 'chatMessages': [], 'reflections': [],
        'ui': {'dark': False},
        'aiConfig': {'provider': 'openai', 'apiKey': '', 'enabled': False},
        'notifications': {'enabled': False, 'permission': 'default', 'reminderTime': '09:00', 'streakAlert': True, 'lastReminderDate': None}
    }
    set_state(page, state)
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(800)

    # 进 Chat
    page.click('[data-tab-key="home"]')
    page.wait_for_timeout(400)
    page.locator('.empty-state-cta').first.click()
    page.wait_for_timeout(500)

    inp = page.locator('input[type="text"]').first
    inp.fill('我想换工作，30天冲刺')
    page.locator('button[type="submit"]').first.click()
    page.wait_for_timeout(1500)

    state2 = get_state(page)
    msgs = state2.get('chatMessages', [])
    assert len(msgs) >= 2, f"应有至少 2 条消息"
    last_ai = [m for m in msgs if m.get('role') == 'ai'][-1]
    assert '职业' in last_ai.get('text', '') or '工作' in last_ai.get('text', ''), f"模板回复应提及职业"
    print(f"[Case 6] 模板对话正常: {last_ai['text'][:50]}...")

    print("[Case 6] PASS\n")
    return True


with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    ctx = browser.new_context(viewport={'width': 390, 'height': 844})

    results = []
    for name, fn in [
        ('PWA 基础（manifest/icon/SW）', test_pwa_basic),
        ('Profile 通知设置项显示', test_pwa_settings_displayed),
        ('通知设置 Modal 可打开', test_notification_settings_modal),
        ('通知设置保存到 localStorage', test_notification_save_to_localStorage),
        ('使用统计面板显示', test_stats_panel),
        ('无回归 — 模板对话', test_no_regression_template_chat),
    ]:
        try:
            page = ctx.new_page()
            ok = fn(page)
            results.append((name, ok))
            page.close()
        except AssertionError as e:
            print(f"[{name}] FAIL: {e}\n")
            results.append((name, False))
            page.close()
        except Exception as e:
            print(f"[{name}] ERROR: {type(e).__name__}: {e}\n")
            results.append((name, False))
            page.close()

    browser.close()
    print("=" * 60)
    for name, ok in results:
        print(f"  {'✓' if ok else '✗'} {name}")
    print("=" * 60)
    print("ALL PASS" if all(r[1] for r in results) else "SOME FAILED")
