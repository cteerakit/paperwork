import { createCanvas, loadImage } from "@napi-rs/canvas"
import { Combine, LayoutGrid, Minimize2, Signature } from "lucide-react"
import { mkdir, writeFile } from "node:fs/promises"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"

// Render the Emerald Minimal Curl icon at each required install size.
// Maskable & Apple touch icons are full-bleed squares so OS masks clip cleanly.
function drawIcon(ctx, size, { fullBleed }) {
  const s = size / 512
  ctx.save()
  ctx.scale(s, s)

  if (!fullBleed) {
    ctx.beginPath()
    ctx.roundRect(0, 0, 512, 512, 116)
    ctx.clip()
  }

  // Paper fills the whole icon, so no emerald bleeds through its antialiased corners
  const paper = ctx.createLinearGradient(20, 20, 380, 380)
  paper.addColorStop(0, "#ffffff")
  paper.addColorStop(1, "#ecfdf5")
  ctx.fillStyle = paper
  ctx.fillRect(0, 0, 512, 512)

  // Emerald underside revealed by the curl
  const under = ctx.createLinearGradient(180, 180, 512, 512)
  under.addColorStop(0, "#065f46")
  under.addColorStop(0.5, "#059669")
  under.addColorStop(1, "#34d399")
  ctx.fillStyle = under
  ctx.beginPath()
  ctx.moveTo(512, 196)
  ctx.lineTo(512, 512)
  ctx.lineTo(196, 512)
  ctx.closePath()
  ctx.fill()

  // Cast shadow onto emerald underside
  const cast = ctx.createLinearGradient(354, 354, 399, 399)
  cast.addColorStop(0, "rgba(2, 44, 34, 0.18)")
  cast.addColorStop(1, "rgba(2, 44, 34, 0)")
  ctx.fillStyle = cast
  ctx.beginPath()
  ctx.moveTo(512, 196)
  ctx.lineTo(196, 512)
  ctx.lineTo(286, 512)
  ctx.lineTo(512, 286)
  ctx.closePath()
  ctx.fill()

  // Sculptural 3D curled flap with soft drop shadow
  ctx.save()
  ctx.shadowColor = "rgba(6, 78, 59, 0.22)"
  ctx.shadowBlur = 36 * s
  ctx.shadowOffsetX = -14 * s
  ctx.shadowOffsetY = -14 * s
  const curl = ctx.createLinearGradient(204, 204, 412, 412)
  curl.addColorStop(0, "#a7f3d0")
  curl.addColorStop(0.38, "#ffffff")
  curl.addColorStop(0.76, "#d1fae5")
  curl.addColorStop(1, "#6ee7b7")
  ctx.fillStyle = curl
  ctx.beginPath()
  ctx.moveTo(512, 196)
  ctx.bezierCurveTo(428, 210, 332, 200, 274, 226)
  ctx.bezierCurveTo(230, 246, 216, 274, 206, 326)
  ctx.bezierCurveTo(194, 384, 208, 446, 196, 512)
  ctx.closePath()
  ctx.fill()
  ctx.restore()

  // Crisp subtle border on non-full-bleed squircle icons for light-mode contrast.
  // Centred on the clip edge, so only the inner half shows and no fill peeks out around it.
  if (!fullBleed) {
    ctx.strokeStyle = "rgba(110, 231, 183, 0.6)"
    ctx.lineWidth = 14
    ctx.beginPath()
    ctx.roundRect(0, 0, 512, 512, 116)
    ctx.stroke()
  }

  ctx.restore()
}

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
