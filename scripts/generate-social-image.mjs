import { createCanvas, GlobalFonts } from '@napi-rs/canvas'
import { writeFileSync } from 'node:fs'

GlobalFonts.registerFromPath('public/fonts/NotoSans-Regular.ttf', 'Noto')
GlobalFonts.registerFromPath('public/fonts/NotoSans-Bold.ttf', 'Noto Bold')
const canvas = createCanvas(1200, 630)
const c = canvas.getContext('2d')
c.fillStyle = '#f2fbf7'
c.fillRect(0, 0, 1200, 630)
c.fillStyle = '#059669'
c.fillRect(0, 0, 1200, 10)
function rect(x, y, w, h, r, color) {
  c.fillStyle = color
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  c.fill()
}
function text(value, x, y, size, color, bold = false) {
  c.font = `${size}px "${bold ? 'Noto Bold' : 'Noto'}"`
  c.fillStyle = color
  c.fillText(value, x, y)
}
function drawMiniIcon(x, y, size) {
  const s = size / 512
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  c.beginPath()
  c.roundRect(0, 0, 512, 512, 116)
  c.clip()
  const under = c.createLinearGradient(180, 180, 512, 512)
  under.addColorStop(0, '#065f46')
  under.addColorStop(0.5, '#059669')
  under.addColorStop(1, '#34d399')
  c.fillStyle = under
  c.fillRect(0, 0, 512, 512)
  const paper = c.createLinearGradient(20, 20, 380, 380)
  paper.addColorStop(0, '#ffffff')
  paper.addColorStop(1, '#ecfdf5')
  c.fillStyle = paper
  c.beginPath()
  c.moveTo(0, 0)
  c.lineTo(512, 0)
  c.lineTo(512, 196)
  c.lineTo(196, 512)
  c.lineTo(0, 512)
  c.closePath()
  c.fill()
  const cast = c.createLinearGradient(196, 196, 452, 452)
  cast.addColorStop(0, 'rgba(2, 44, 34, 0.42)')
  cast.addColorStop(1, 'rgba(2, 44, 34, 0)')
  c.fillStyle = cast
  c.beginPath()
  c.moveTo(512, 196)
  c.lineTo(196, 512)
  c.lineTo(286, 512)
  c.lineTo(512, 286)
  c.closePath()
  c.fill()
  const curl = c.createLinearGradient(204, 204, 412, 412)
  curl.addColorStop(0, '#a7f3d0')
  curl.addColorStop(0.38, '#ffffff')
  curl.addColorStop(0.76, '#d1fae5')
  curl.addColorStop(1, '#6ee7b7')
  c.fillStyle = curl
  c.beginPath()
  c.moveTo(512, 196)
  c.bezierCurveTo(428, 210, 332, 200, 274, 226)
  c.bezierCurveTo(230, 246, 216, 274, 206, 326)
  c.bezierCurveTo(194, 384, 208, 446, 196, 512)
  c.closePath()
  c.fill()
  c.restore()
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  c.strokeStyle = 'rgba(110, 231, 183, 0.7)'
  c.lineWidth = 8
  c.beginPath()
  c.roundRect(4, 4, 504, 504, 112)
  c.stroke()
  c.restore()
}
drawMiniIcon(68, 66, 48)
text('Paperwork', 130, 102, 34, '#0f2920', true)
text('Everyday', 68, 234, 70, '#0c231b', true)
text('PDF tools.', 68, 321, 70, '#059669', true)
text('Merge, split, sign, and more.', 71, 388, 27, '#4b635a')
rect(70, 453, 157, 43, 21, '#d1fae5')
text('No sign-up', 90, 482, 21, '#047857', true)
text('Your files stay on your device.', 71, 551, 23, '#4b635a')
c.save()
c.translate(876, 305)
c.rotate(-0.14)
rect(-119, -173, 250, 332, 19, '#a7f3d0')
c.restore()
c.save()
c.translate(907, 312)
c.rotate(0.09)
c.shadowColor = '#064e3b2e'
c.shadowBlur = 35
c.shadowOffsetY = 16
rect(-120, -166, 250, 332, 19, '#ffffff')
c.shadowColor = 'transparent'
rect(-88, -125, 70, 31, 8, '#ecfdf5')
text('PDF', -75, -103, 19, '#059669', true)
for (let i = 0; i < 4; i++) rect(-87, -58 + i * 28, i === 3 ? 112 : 176, 8, 4, '#dce8e3')
c.strokeStyle = '#059669'
c.lineWidth = 4
c.lineCap = 'round'
c.beginPath()
c.moveTo(-70, 102)
c.bezierCurveTo(0, 20, -40, 145, 12, 90)
c.bezierCurveTo(40, 60, 20, 125, 82, 85)
c.stroke()
c.restore()
rect(990, 420, 90, 90, 26, '#059669')
c.strokeStyle = '#ffffff'
c.lineWidth = 7
c.beginPath()
c.moveTo(1015, 465)
c.lineTo(1031, 481)
c.lineTo(1058, 450)
c.stroke()
writeFileSync('public/og.png', canvas.toBuffer('image/png'))
