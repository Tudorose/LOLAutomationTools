# AGENTS.md

本文件给在本仓库工作的 AI Agent（Codex / Copilot 等）提供仓库级约定。

## 项目是什么

LOLAutomationTools（LOLATS）是《英雄联盟》客户端功能扩展工具：通过 LOL Client API（LCU）实现自动选/禁英雄、自动接受对局、自动重连、符文应用、战绩查询、生涯个性化等辅助操作。软件定位是**辅助手动操作**，不代打、不自动对局。

| 目录 | 作用 |
|---|---|
| `Config/` | 功能配置 JSON（Program/Schemes/Backdrops 等） |
| `opgg-launcher/` | OPGG 启动器集成（Python `launcher.py`） |
| `voice-module/` | 语音模块 |

# 构建与测试

```bash
# 测试（Node 20+，零依赖）
node --test
```

Python 工具（opgg-launcher）：见 `opgg-launcher/README.md` 的依赖说明。

## 提交信息

使用 Conventional Commits：`feat:` / `fix:` / `docs:` / `chore:` / `refactor:`。

## Triage（问题分诊）

本仓库启用了自动分诊 Agent，详见 [docs/TRIAGE.md](docs/TRIAGE.md)。**手动分诊（例如 `/triage`）沿用同一套标签体系**：

每个条目恰好 **一个分类 + 一个状态**。

**分类**：`bug`（现有行为不符预期）｜`enhancement`（新功能或改进）

**状态**：

| 标签 | 含义 |
|---|---|
| `needs-triage` | 需要维护者评估或做设计决策 |
| `needs-info` | 等待报告人补充信息 |
| `ready-for-agent` | 需求完整、边界清晰、可独立验证，可交给 AFK Agent |
| `ready-for-human` | 需要人工实现、外部凭据、架构取舍或真机测试 |
| `wontfix` | 不处理 |

**辅助标签**：`question`、`duplicate`、`documentation`、`invalid`。

### 规则

1. 任何发到 issue tracker 的 AI 评论，**必须**以下面这行开头：
   `> *本评论由 AI 在 triage（问题分诊）过程中自动生成。*`
2. `ready-for-agent` / `ready-for-human` 必须附 **Agent Brief**：行为化描述，**不写文件路径与行号**，包含可独立验证的验收标准与明确的 Out of scope。
3. **不关闭 issue**。`wontfix` 只给建议，关闭由维护者执行。
4. 被拒绝的 **enhancement** 写入 `.out-of-scope/<concept>.md`（含决策、理由、历史请求）；**已实现**的功能不要写进去。
5. 分诊前先查 `.out-of-scope/*.md` 与已有 issue，避免重复。
6. 不要编造文件路径、函数名、配置项；不确定就写「需维护者确认」。

### 领域速查

- 「自动接受对局不生效」→ 常见 bug；需版本号与对局模式信息，判 `needs-info`
- 「游戏更新后功能失效」→ LCU 接口随客户端大版本变化，判 `needs-info` 并等待适配
- 「代打 / 自动打完对局 / 刷胜率」→ 一律 `wontfix`，明确说明与软件定位、游戏公平性冲突
- 「LCU 连接失败 / lockfile 读不到」→ 通常是客户端未启动或权限不一致（需管理员运行）
- 「符文应用错误」→ 符文功能依赖 Config/ JSON 与客户端符文页结构
