# startMinimized 字段说明

## 概述

`startMinimized` 是 `Config/Program.json` 中的一个布尔配置字段，用于控制启动器启动时是否最小化到系统托盘。

## 字段详情

| 属性 | 值 |
|------|-----|
| **字段名** | `startMinimized` |
| **类型** | `boolean` |
| **默认值** | `false` |
| **配置文件** | `Config/Program.json` |

## 行为说明

- **`true`**：启动器启动时直接最小化到系统托盘，不显示主窗口。
- **`false`**（默认）：启动器启动时正常显示主窗口。

## 配置示例

```json
{
  "LeagueClientVersion": "15.24.1",
  "DefaultScheme": "{5A9C1F22-8E4B-4C9F-9A33-7C1D8F0B4E21}",
  "DefaultSchemeVersion": 1,
  "DefaultBackdrop": null,
  "AllowOtherPlatform": true,
  "startMinimized": false
}
```

## 适用场景

- 用户希望启动器在后台静默运行，仅通过托盘图标交互
- 自动启动场景下避免窗口抢占焦点
- 服务器/无头环境部署时减少界面干扰

## 注意事项

1. 该字段仅在启动器支持托盘最小化功能时生效
2. 修改配置后需重启启动器生效
3. 若配置文件中缺少该字段，将使用默认值 `false`
