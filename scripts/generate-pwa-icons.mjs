import { createCanvas, loadImage } from "@napi-rs/canvas"
import { Combine, LayoutGrid, Minimize2, Signature } from "lucide-react"
import { mkdir, writeFile } from "node:fs/promises"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { drawIcon } from "./app-icon.mjs"

for (const [file, size, fullBleed] of [
  ["pwa-192.png", 192, false],
  ["pwa-512.png", 512, false],
  ["pwa-maskable-512.png", 512, true],
  ["apple-touch-icon.png", 180, true],
  // The Microsoft Store's app tile.
  ["../design/microsoft-store/tile-300.png", 300, true],
  // The Chrome extension's icons.
  ...[16, 32, 48, 128].map((size) => [`../extension/public/icons/${size}.png`, size, false]),
]) {
  const canvas = createCanvas(size, size)
  const ctx = canvas.getContext("2d")
  drawIcon(ctx, size, { fullBleed })
  await writeFile(new URL(`../public/${file}`, import.meta.url), canvas.toBuffer("image/png"))
}

// Icons of the installed app's shortcuts (right-click its taskbar icon): each tool's icon, in the color
// it has in the app (src/tools/registry.ts), on a pale tile that shows on light and dark menus.
await mkdir(new URL("../public/shortcuts/", import.meta.url), { recursive: true })
for (const [file, icon, color, background] of [
  ["merge", Combine, "#7c3aed", "#ede9fe"],
  ["compress", Minimize2, "#059669", "#d1fae5"],
  ["sign", Signature, "#4f46e5", "#e0e7ff"],
  ["organize", LayoutGrid, "#0284c7", "#e0f2fe"],
]) {
  const canvas = createCanvas(192, 192)
  const ctx = canvas.getContext("2d")
  ctx.fillStyle = background
  ctx.beginPath()
  ctx.roundRect(0, 0, 192, 192, 40)
  ctx.fill()
  const svg = renderToStaticMarkup(createElement(icon, { size: 112, color }))
  ctx.drawImage(await loadImage(Buffer.from(svg)), 40, 40, 112, 112)
  await writeFile(new URL(`../public/shortcuts/${file}.png`, import.meta.url), canvas.toBuffer("image/png"))
}
