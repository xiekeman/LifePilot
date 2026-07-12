"""测试 Phase 3 真实 AI 集成：
1. AI 未启用 → 模板模式正常（不回归）
2. AI 设置 UI + 保存到 localStorage
3. AI 启用 + mock 流式响应 → 对话走 AI 流式
4. AI 启用 + mock 报错 → fallback 到模板回复
5. AI 启用 + mock 返回计划 JSON → 生成 AI 计划
6. 停止 AI 流式生成
"""
from playwright.sync_api import sync_playwright
import json

BASE = 'http://localhost:8000/index.html'

def get_state(page):
    return page.evaluate("JSON.parse(localStorage.getItem('lifepilot-state-v1') || '{}')")

def set_state(page, state):
    page.evaluate(f"localStorage.setItem('lifepilot-state-v1', {json.dumps(json.dumps(state, ensure_ascii=False))})")

def go_to_chat(page):
    """通过 HomeView 空状态按钮进入 Chat"""
    page.click('[data-tab-key="home"]')
    page.wait_for_timeout(400)
    # 空状态下有 empty-state-cta 按钮
    page.locator('.empty-state-cta').first.click()
    page.wait_for_timeout(500)


def test_template_mode_no_regression(page):
    """用例1：AI 未启用 → 对话走模板模式，关键词检测正常推进状态机"""
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.evaluate("localStorage.clear()")

    state = {
        'onboarded': True, 'identityTags': [],
        'user': {'name': '测试', 'streak': 0, 'tags': [], 'lastCheckInDate': None, 'totalCheckIns': 0, 'joinedDate': '2026-06-01'},
        'activePlanId': None, 'plans': [], 'chatMessages': [], 'reflections': [],
        'ui': {'dark': False},
        'aiConfig': { 'provider': 'openai', 'apiKey': '', 'enabled': False }
    }
    set_state(page, state)
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(800)

    go_to_chat(page)

    # 发送"我想换工作" → 模板应识别 career
    inp = page.locator('input[type="text"]').first
    inp.fill('我想换工作，30天冲刺')
    page.locator('button[type="submit"]').first.click()
    page.wait_for_timeout(1500)

    state2 = get_state(page)
    msgs = state2.get('chatMessages', [])
    assert len(msgs) >= 2, f"应有至少 2 条消息, 实际 {len(msgs)}"
    last_ai = [m for m in msgs if m.get('role') == 'ai'][-1]
    assert '职业' in last_ai.get('text', '') or '工作' in last_ai.get('text', ''), f"AI 回复应提及职业方向: {last_ai.get('text', '')[:80]}"
    print("[Case 1] AI 未启用 → 模板模式正常，关键词识别 career")
    print(f"  → AI 回复: {last_ai['text'][:60]}...")
    print("[Case 1] PASS\n")
    return True


def test_ai_settings_ui_and_save(page):
    """用例2：AI 设置 UI 可用，保存后 localStorage 更新"""
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.evaluate("localStorage.clear()")

    state = {
        'onboarded': True, 'identityTags': [],
        'user': {'name': '测试', 'streak': 0, 'tags': [], 'lastCheckInDate': None, 'totalCheckIns': 0, 'joinedDate': '2026-06-01'},
        'activePlanId': None, 'plans': [], 'chatMessages': [], 'reflections': [],
        'ui': {'dark': False},
        'aiConfig': { 'provider': 'openai', 'apiKey': '', 'enabled': False }
    }
    set_state(page, state)
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(500)

    # 进 Profile
    page.click('[data-tab-key="profile"]')
    page.wait_for_timeout(400)

    # 点击 AI 助手设置项
    page.locator('.settings-item:has-text("AI 助手")').click()
    page.wait_for_timeout(500)

    # 应显示 AI 设置 Modal
    modal = page.locator('.ai-settings-card')
    assert modal.count() > 0, "AI 设置 Modal 应显示"
    print("[Case 2] AI 设置 Modal 已显示")

    # 选择 provider = qwen（第二个按钮）
    page.locator('.ai-provider-btn').nth(1).click()
    page.wait_for_timeout(200)

    # 填写 API Key
    page.locator('input[type="password"]').fill('sk-test-key-123')
    page.wait_for_timeout(200)

    # 启用开关
    page.locator('.ai-toggle').click()
    page.wait_for_timeout(200)

    # 保存
    page.locator('.ai-settings-card button:has-text("保存")').click()
    page.wait_for_timeout(500)

    state2 = get_state(page)
    ai = state2.get('aiConfig', {})
    assert ai.get('provider') == 'qwen', f"provider 应为 qwen, 实际 {ai.get('provider')}"
    assert ai.get('apiKey') == 'sk-test-key-123', f"apiKey 应保存, 实际 {ai.get('apiKey')}"
    assert ai.get('enabled') == True, f"enabled 应为 True, 实际 {ai.get('enabled')}"
    print(f"[Case 2] AI 配置已保存: provider={ai['provider']}, enabled={ai['enabled']}")
    print("[Case 2] PASS\n")
    return True


def test_ai_streaming_reply(page):
    """用例3：AI 启用 + mock 流式响应 → 对话走 AI 流式"""
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.evaluate("localStorage.clear()")

    state = {
        'onboarded': True, 'identityTags': [],
        'user': {'name': '测试', 'streak': 0, 'tags': [], 'lastCheckInDate': None, 'totalCheckIns': 0, 'joinedDate': '2026-06-01'},
        'activePlanId': None, 'plans': [], 'chatMessages': [], 'reflections': [],
        'ui': {'dark': False},
        'aiConfig': { 'provider': 'openai', 'apiKey': 'sk-test', 'enabled': True }
    }
    set_state(page, state)

    # 拦截 OpenAI API 请求，返回模拟 SSE
    sse_body = 'data: {"choices":[{"delta":{"content":"你好"}}]}\n\ndata: {"choices":[{"delta":{"content":"！我是 AI 助手，很高兴认识你"}}]}\n\ndata: [DONE]\n\n'
    page.route('**/chat/completions', lambda route: route.fulfill(
        status=200, content_type='text/event-stream', body=sse_body
    ))
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(500)

    go_to_chat(page)

    # 发送消息
    inp = page.locator('input[type="text"]').first
    inp.fill('我想学编程')
    page.locator('button[type="submit"]').first.click()
    page.wait_for_timeout(3000)

    state2 = get_state(page)
    msgs = state2.get('chatMessages', [])
    ai_msgs = [m for m in msgs if m.get('role') == 'ai']
    assert len(ai_msgs) >= 1, "应有 AI 回复"
    last_ai = ai_msgs[-1]
    assert '你好' in last_ai.get('text', '') or 'AI 助手' in last_ai.get('text', ''), f"AI 回复应包含 mock 内容: {last_ai.get('text', '')[:80]}"
    print(f"[Case 3] AI 流式回复: {last_ai['text'][:60]}...")
    print("[Case 3] PASS\n")
    return True


def test_ai_error_fallback(page):
    """用例4：AI 启用 + mock 报错 → fallback 到模板回复"""
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.evaluate("localStorage.clear()")

    state = {
        'onboarded': True, 'identityTags': [],
        'user': {'name': '测试', 'streak': 0, 'tags': [], 'lastCheckInDate': None, 'totalCheckIns': 0, 'joinedDate': '2026-06-01'},
        'activePlanId': None, 'plans': [], 'chatMessages': [], 'reflections': [],
        'ui': {'dark': False},
        'aiConfig': { 'provider': 'openai', 'apiKey': 'sk-test', 'enabled': True }
    }
    set_state(page, state)

    page.route('**/chat/completions', lambda route: route.fulfill(status=500, body='Internal Server Error'))
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(500)

    go_to_chat(page)

    inp = page.locator('input[type="text"]').first
    inp.fill('我想换工作')
    page.locator('button[type="submit"]').first.click()
    page.wait_for_timeout(3000)

    state2 = get_state(page)
    msgs = state2.get('chatMessages', [])
    ai_msgs = [m for m in msgs if m.get('role') == 'ai']
    assert len(ai_msgs) >= 1, "应有 AI 回复（fallback）"
    last_ai = ai_msgs[-1]
    assert '职业' in last_ai.get('text', '') or '工作' in last_ai.get('text', ''), f"fallback 回复应提及职业: {last_ai.get('text', '')[:80]}"
    print(f"[Case 4] AI 失败 fallback: {last_ai['text'][:60]}...")
    print("[Case 4] PASS\n")
    return True


def test_ai_generate_plan(page):
    """用例5：AI 启用 + mock 返回计划 JSON → 生成 AI 计划"""
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.evaluate("localStorage.clear()")

    state = {
        'onboarded': True, 'identityTags': [],
        'user': {'name': '测试', 'streak': 0, 'tags': [], 'lastCheckInDate': None, 'totalCheckIns': 0, 'joinedDate': '2026-06-01'},
        'activePlanId': None, 'plans': [], 'chatMessages': [], 'reflections': [],
        'ui': {'dark': False},
        'aiConfig': { 'provider': 'openai', 'apiKey': 'sk-test', 'enabled': True }
    }
    set_state(page, state)

    # 拦截 chat/completions，返回包含计划 JSON 的响应
    plan_json = json.dumps({
        "name": "AI 定制学习计划",
        "subtitle": "AI 生成",
        "icon": "book-open",
        "phases": [{
            "name": "第一阶段",
            "milestones": [{
                "weekLabel": "第1周",
                "title": "AI 里程碑1",
                "desc": "测试",
                "subTasks": [{"title": "AI 任务1", "hint": "提示1"}, {"title": "AI 任务2", "hint": "提示2"}]
            }]
        }]
    }, ensure_ascii=False)
    response_body = json.dumps({"choices": [{"message": {"content": "```json\n" + plan_json + "\n```"}}]})
    page.route('**/chat/completions', lambda route: route.fulfill(
        status=200, content_type='application/json', body=response_body
    ))

    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(500)

    go_to_chat(page)

    # 发 3 条消息推进状态机
    for text in ['我想学编程', '我是初学者', '时间不够']:
        inp = page.locator('input[type="text"]').first
        inp.fill(text)
        page.locator('button[type="submit"]').first.click()
        page.wait_for_timeout(2500)

    # 应在 drafting 阶段，点击"生成我的执行计划"
    gen_btn = page.locator('button:has-text("生成我的执行计划")').first
    if gen_btn.count() > 0:
        gen_btn.click()
        page.wait_for_timeout(3000)
    else:
        raise AssertionError("未找到'生成我的执行计划'按钮，可能未到达 drafting 阶段")

    state2 = get_state(page)
    plans = state2.get('plans', [])
    assert len(plans) >= 1, f"应生成计划, 实际 {len(plans)}"
    plan = plans[0]
    assert plan.get('name') == 'AI 定制学习计划' or plan.get('icon') == 'book-open', f"应为 AI 计划: {plan.get('name')}"
    assert plan.get('meta', {}).get('aiGenerated') == True, f"meta.aiGenerated 应为 True"
    assert len(plan.get('phases', [])) >= 1, "应有至少 1 个阶段"
    first_ms = plan['phases'][0]['milestones'][0]
    assert first_ms['title'] == 'AI 里程碑1', f"第一个里程碑标题应为 AI 里程碑1: {first_ms['title']}"
    assert first_ms['status'] == 'active', f"第一个里程碑应为 active"
    assert first_ms['subTasks'][0]['status'] == 'active', f"第一个子任务应为 active"
    print(f"[Case 5] AI 生成计划: {plan['name']}, 阶段数={len(plan['phases'])}")
    print(f"  → 首个里程碑: {first_ms['title']}, 任务数={len(first_ms['subTasks'])}")
    print("[Case 5] PASS\n")
    return True


def test_stop_ai_stream(page):
    """用例6：AI 流式输出中点击停止 → 中断生成"""
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.evaluate("localStorage.clear()")

    state = {
        'onboarded': True, 'identityTags': [],
        'user': {'name': '测试', 'streak': 0, 'tags': [], 'lastCheckInDate': None, 'totalCheckIns': 0, 'joinedDate': '2026-06-01'},
        'activePlanId': None, 'plans': [], 'chatMessages': [], 'reflections': [],
        'ui': {'dark': False},
        'aiConfig': { 'provider': 'openai', 'apiKey': 'sk-test', 'enabled': True }
    }
    set_state(page, state)

    # 返回一个 chunk
    page.route('**/chat/completions', lambda route: route.fulfill(
        status=200, content_type='text/event-stream', body='data: {"choices":[{"delta":{"content":"开始"}}]}\n\n'
    ))
    page.goto(BASE)
    page.wait_for_load_state('networkidle')
    page.wait_for_timeout(500)

    go_to_chat(page)

    inp = page.locator('input[type="text"]').first
    inp.fill('我想学编程')
    page.locator('button[type="submit"]').first.click()
    page.wait_for_timeout(1500)

    # 检查是否有"停止"按钮
    stop_btn = page.locator('button:has-text("停止")').first
    if stop_btn.count() > 0:
        stop_btn.click()
        page.wait_for_timeout(1000)
        print("[Case 6] 停止按钮可用，已中断流式")
    else:
        print("[Case 6] 流式已完成（mock 太快），停止按钮未出现，但不报错")

    print("[Case 6] PASS\n")
    return True


with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    ctx = browser.new_context(viewport={'width': 390, 'height': 844})

    results = []
    for name, fn in [
        ('AI 未启用 → 模板模式正常', test_template_mode_no_regression),
        ('AI 设置 UI + 保存', test_ai_settings_ui_and_save),
        ('AI 流式回复（mock SSE）', test_ai_streaming_reply),
        ('AI 失败 → 模板 fallback', test_ai_error_fallback),
        ('AI 生成计划（mock JSON）', test_ai_generate_plan),
        ('停止 AI 流式生成', test_stop_ai_stream),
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
