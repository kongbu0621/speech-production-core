# speech-production-core

**语音片段与字幕对齐** · 将已经确定时间边界的语音片段转换为带毫秒时间码的 SRT 字幕。

首版提供一个可执行的 JavaScript 接口。适用于配音工具和字幕导出器。仅使用标准库，无需网络服务、模型、素材或账号。

## 本地验证

需要 Node.js 22+ 和 npm。进入仓库根目录，依次执行以下命令。

```sh
npm ci --offline --ignore-scripts --no-audit --no-fund
npm run check
npm run demo
npm run verify:package
```

输出两个字幕块。第一段从 0 到 1500 毫秒，第二段从 1700 毫秒开始，中间保留 200 毫秒静音。

## 从其他项目调用

在仓库中执行 `npm pack --offline --ignore-scripts`。在调用方项目运行 `npm install --offline --ignore-scripts --no-audit --no-fund /path/to/speech-production-core-0.1.0-alpha.1.tgz`，将路径替换为生成的压缩包。以下示例可保存为 `demo.mjs` 后执行 `node demo.mjs`。

```js
import { toSrt } from 'speech-production-core';

const result = toSrt([
  { startMs: 0, endMs: 1500, text: '第一段。' },
  { startMs: 1700, endMs: 3100, text: '第二段。' }
]);
process.stdout.write(result);
```

按播放顺序传入 {startMs, endMs, text} 数组。区间左闭右开，时间为 0 至 359999999 的整数毫秒。文本是非空纯文本，可含多行，禁用空白行和不可见的 C0 控制字符（换行、制表符除外）。

SRT 纯文本，序号从 1 递增，时间写作 HH:MM:SS,mmm。换行统一为 LF，非空结果以单个 LF 结束，空数组返回空串。写文件时使用 UTF-8。

## 范围与维护

此版本未实现合成语音、克隆声音、自动听写、推断音频时长或视频合成。示例仅用合成数据。软件包仅供本地安装，未选择开源许可，也未发布到 npm。清单中的 `private` 用于防止误发至包注册表，Git 仓库的公开可见性单独管理。

[需求](docs/requirements.md) · [架构](docs/architecture.md) · [实施与验收](docs/implementation.md) · [建仓决定](docs/formation.md)
