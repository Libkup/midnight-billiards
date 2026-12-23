# 午夜台球 · 主副驾双屏拼接版

这是在你给的原项目基础上改出来的版本。原版所有单屏功能都保留；加上 `?cross=left/right` 参数后才进入双屏模式。

![两屏拼接效果](preview.jpg)


## 在线地址

已部署到 GitHub Pages：

- 中控屏（左屏）：`https://libkup.github.io/midnight-billiards/?cross=left&room=car1`
- 副驾屏（右屏）：`https://libkup.github.io/midnight-billiards/?cross=right&room=car1`

普通单屏版：`https://libkup.github.io/midnight-billiards/`

## 怎么用（最快）

两块屏都打开 **同一份 index.html**（同一个地址、同一个浏览器、同一个 room）。

- 左屏 / 中控屏（主机）：
  `index.html?cross=left&room=car1`
- 右屏 / 副驾屏（从机）：
  `index.html?cross=right&room=car1`

`room` 随便起一个，但两边必须相同；建议固定一个，例如 `car1`。

如果放到 GitHub Pages，就是：

- `https://dafeilaoshi666.github.io/midnight-billiards/?cross=left&room=car1`
- `https://dafeilaoshi666.github.io/midnight-billiards/?cross=right&room=car1`

注意：两个网址必须用**同一个浏览器**打开，才能通过 BroadcastChannel 直接通信（同浏览器里的两个窗口/标签页即可）；如果两个屏用的是两个不同的浏览器 App，请看下面的“不同浏览器”。

## 两个浏览器也能联机（可选 relay）

本目录里的 `relay.mjs` 是一个很小的 HTTP + WebSocket 服务，跑在手机、电脑或任意能访问到的设备上即可。

1. 在 `midnight-cross` 目录执行（目录里已经带好依赖）：
   ```
   npm start
   ```
   终端会显示 `http://<本机IP>:8787/`。
2. 让车机和这台设备在同一个 Wi-Fi / 手机热点下。
3. 两块屏分别打开：
   - `http://<本机IP>:8787/?cross=left&room=car1`
   - `http://<本机IP>:8787/?cross=right&room=car1`

用 8787 端口打开时页面会自动连同一个端口的 WebSocket；如果你把 relay 放在别的端口，也可以手动加参数：

`...&ws=ws://<本机IP>:<端口>`

注意：`ws://` 只能用于 HTTP 页面；如果页面是 HTTPS（例如 GitHub Pages），浏览器会拦截普通 `ws://`，那时需要 `wss://` 的反向代理或改成同浏览器方式。

## 校准

右上角“校准”按钮：

- **整体缩放**：会同时作用于两块屏，保证两屏球桌比例一致。
- **上下**：只移动本屏，用来对齐两边浏览器窗口的物理高度。
- “本屏复位”只复位本屏的上下偏移。

页面默认把球桌顶部对齐，两屏不需要额外调左右；只调上下即可。两屏的浏览器窗口应尽量上下边缘对齐。

## 操作

- 原版手势都保留：拖动瞄准，沿球杆后拉、松手出杆。
- 双屏模式下每块屏右下角多了一个“按住出杆”：按住蓄力，松开击球。**两块屏都能按**，所以即使白球在另一边也可以从自己这边出杆。
- 在任意一块屏上拖动都可以修改瞄准方向。
- 如果不想用按钮，在原版手势下也可以按住两屏连起来的瞄准线往后拉，松手出杆。
- 重新摆球按钮两块屏都能点，以主机为准。

## 说明

- 左屏是主机，负责物理计算和回合判断；右屏只负责显示和转发触摸。右屏不会自己跑球。
- 球桌宽度默认是 `3400`。要改必须两边 URL 同时加相同的 `?w=...`，否则物理坐标会对不上。
- 声音由主机（左屏）播放。
- 主机页面刷新后会自动重连，右屏会重新接收状态。
- 普通单屏模式不受影响，直接打开 `index.html` 即可（不带 `?cross`）。

源项目：https://dafeilaoshi666.github.io/midnight-billiards/
