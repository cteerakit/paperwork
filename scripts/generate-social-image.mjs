// Regenerates public/og.png, the link preview image of pages without their own.
import { writeFileSync } from 'node:fs'
import { createArtwork, rect, text } from './social-image.ts'

const { canvas, c } = createArtwork()
text(c, 'Everyday', 68, 234, 70, '#0c231b', true)
text(c, 'PDF tools.', 68, 321, 70, '#059669', true)
text(c, 'Merge, split, sign, and more.', 71, 388, 27, '#4b635a')
rect(c, 70, 453, 157, 43, 21, '#d1fae5')
text(c, 'No sign-up', 90, 482, 21, '#047857', true)
text(c, 'Your files stay on your device.', 71, 551, 23, '#4b635a')
rect(c, 990, 420, 90, 90, 26, '#059669')
c.strokeStyle = '#ffffff'
c.lineWidth = 7
c.lineCap = 'butt'
c.beginPath()
c.moveTo(1015, 465)
c.lineTo(1031, 481)
c.lineTo(1058, 450)
c.stroke()
writeFileSync('public/og.png', canvas.toBuffer('image/png'))
