import { createCanvas } from "@napi-rs/canvas"
import { writeFile } from "node:fs/promises"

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

  // Emerald underside revealed by the curl
  const under = ctx.createLinearGradient(180, 180, 512, 512)
  under.addColorStop(0, "#065f46")
  under.addColorStop(0.5, "#059669")
  under.addColorStop(1, "#34d399")
  ctx.fillStyle = under
  ctx.fillRect(0, 0, 512, 512)

  // Crisp white paper plane with diagonal peel
  const paper = ctx.createLinearGradient(20, 20, 380, 380)
  paper.addColorStop(0, "#ffffff")
  paper.addColorStop(1, "#ecfdf5")
  ctx.fillStyle = paper
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.lineTo(512, 0)
  ctx.lineTo(512, 196)
  ctx.lineTo(196, 512)
  ctx.lineTo(0, 512)
  ctx.closePath()
  ctx.fill()

  // Cast shadow onto emerald underside
  const cast = ctx.createLinearGradient(196, 196, 452, 452)
  cast.addColorStop(0, "rgba(2, 44, 34, 0.46)")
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

  ctx.restore()

  // Crisp subtle border on non-full-bleed squircle icons for light-mode contrast
  if (!fullBleed) {
    ctx.save()
    ctx.scale(s, s)
    ctx.strokeStyle = "rgba(110, 231, 183, 0.6)"
    ctx.lineWidth = 6
    ctx.beginPath()
    ctx.roundRect(4, 4, 504, 504, 112)
    ctx.stroke()
    ctx.restore()
  }
}

for (const [file, size, fullBleed] of [
  ["pwa-192.png", 192, false],
  ["pwa-512.png", 512, false],
  ["pwa-maskable-512.png", 512, true],
  ["apple-touch-icon.png", 180, true],
]) {
  const canvas = createCanvas(size, size)
  const ctx = canvas.getContext("2d")
  drawIcon(ctx, size, { fullBleed })
  await writeFile(new URL(`../public/${file}`, import.meta.url), canvas.toBuffer("image/png"))
}
