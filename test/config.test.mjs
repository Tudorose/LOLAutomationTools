import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));

async function readText(rel) {
  return fs.readFile(path.join(ROOT, rel), 'utf8');
}

const DIGEST_RE = /@sha256:[a-f0-9]{64}$/;

// ---------------------------------------------------------------------------
// Issue Agent deployment contract (.issue-agent.yml)
// ---------------------------------------------------------------------------

test('.issue-agent.yml 声明 version 1', async () => {
  const text = await readText('.issue-agent.yml');
  assert.match(text, /^version:\s*1\s*$/m);
});

test('.issue-agent.yml 启用 agent 与自动修复', async () => {
  const text = await readText('.issue-agent.yml');
  assert.match(text, /^\s*enabled:\s*true\s*$/m);
  assert.match(text, /^\s*auto_repair:\s*true\s*$/m);
});

test('.issue-agent.yml 测试镜像按 SHA256 digest 固定', async () => {
  const text = await readText('.issue-agent.yml');
  const m = text.match(/image:\s*"([^"]+)"/);
  assert.ok(m, '测试 profile 未声明 image');
  assert.match(m[1], DIGEST_RE, `镜像未按 digest 固定: ${m[1]}`);
});

test('.issue-agent.yml 写锁定 .github 与自身配置', async () => {
  const text = await readText('.issue-agent.yml');
  const denied = text.split('denied_paths:')[1] ?? '';
  assert.match(denied, /\.github\/\*\*/);
  assert.match(denied, /\.issue-agent\.yml/);
});

test('.issue-agent.yml 声明四类模型与调用限额', async () => {
  const text = await readText('.issue-agent.yml');
  for (const key of ['triage:', 'investigate:', 'coding:', 'review:', 'fallback:']) {
    assert.ok(text.includes(key), `models 缺少 ${key}`);
  }
  for (const key of ['max_model_calls:', 'max_tool_rounds:', 'max_repair_iterations:', 'max_daily_calls:']) {
    assert.ok(text.includes(key), `limits 缺少 ${key}`);
  }
});

test('issue-agent 工作流固定中央仓库完整 SHA', async () => {
  const text = await readText('.github/workflows/issue-agent.yml');
  const m = text.match(/AGENT_REF:\s*([0-9a-f]{40})/);
  assert.ok(m, 'AGENT_REF 未固定为 40 位完整 SHA');
});

// ---------------------------------------------------------------------------
// 仓库自身产物完整性
// ---------------------------------------------------------------------------

test('Config/*.json 全部可解析', async () => {
  const files = (await fs.readdir(path.join(ROOT, 'Config'))).filter((f) => f.endsWith('.json'));
  assert.ok(files.length >= 5, `Config 目录 JSON 数量异常: ${files.length}`);
  for (const f of files) {
    const obj = JSON.parse(await readText(path.join('Config', f)));
    assert.equal(typeof obj, 'object', `${f} 顶层必须是对象`);
    assert.ok(obj !== null, `${f} 不能为 null`);
  }
});

test('voice-module JSON 配置可解析', async () => {
  for (const f of ['Voice.json', 'rules.json']) {
    const obj = JSON.parse(await readText(path.join('voice-module', f)));
    assert.equal(typeof obj, 'object', `${f} 顶层必须是对象`);
  }
});

test('opgg-launcher 入口与安装脚本存在', async () => {
  for (const f of ['opgg-launcher/launcher.py', 'scripts/install.ps1', 'README.md']) {
    await fs.access(path.join(ROOT, f));
  }
});