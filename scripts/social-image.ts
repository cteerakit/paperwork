/**
 * Draws link preview images (1200 × 630). The build uses `drawPageImage` for every tool in every
 * language and for every article; scripts/generate-social-image.mjs uses the shared artwork for
 * public/og.png.
 */
import { resolve } from "node:path"
import {
  createCanvas,
  GlobalFonts,
  loadImage,
  type SKRSContext2D,
} from "@napi-rs/canvas"
import type { LanguageCode } from "../src/i18n/languages.ts"

export const IMAGE_WIDTH = 1200
export const IMAGE_HEIGHT = 630

const fonts = resolve(import.meta.dirname, "../public/fonts")
const registered = new Set<string>()

/** The fonts for a language: Latin first, then the language's own script. */
const SCRIPT_FONTS: Partial<Record<LanguageCode, string>> = {
  th: "NotoSansThai-{weight}.ttf",
  ja: "NotoSansJP-{weight}.otf",
  zh: "NotoSansSC-{weight}.otf",
  ko: "NotoSansKR-{weight}.otf",
}

function fontFamily(bold: boolean, language: LanguageCode = "en") {
  const files = ["NotoSans-{weight}.ttf", SCRIPT_FONTS[language]]
    .filter((file) => file !== undefined)
    .map((file) => file.replace("{weight}", bold ? "Bold" : "Regular"))
  for (const file of files) {
    if (registered.has(file)) continue
    if (!GlobalFonts.registerFromPath(resolve(fonts, file), file))
      throw new Error(`Missing font ${file}. Run "pnpm fonts".`)
    registered.add(file)
  }
  return files.map((file) => `"${file}"`).join(", ")
}

export function rect(
  c: SKRSContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  color: string
) {
  c.fillStyle = color
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  c.fill()
}

export function text(
  c: SKRSContext2D,
  value: string,
  x: number,
  y: number,
  size: number,
  color: string,
  bold = false,
  language?: LanguageCode
) {
  c.font = `${size}px ${fontFamily(bold, language)}`
  c.fillStyle = color
  c.fillText(value, x, y)
}

function drawLogo(c: SKRSContext2D, x: number, y: number, size: number) {
  const s = size / 512
  c.save()
  c.translate(x, y)
  c.scale(s, s)
  c.beginPath()
  c.roundRect(0, 0, 512, 512, 116)
  c.clip()
  const under = c.createLinearGradient(180, 180, 512, 512)
  under.addColorStop(0, "#065f46")
  under.addColorStop(0.5, "#059669")
  under.addColorStop(1, "#34d399")
  c.fillStyle = under
  c.fillRect(0, 0, 512, 512)
  const paper = c.createLinearGradient(20, 20, 380, 380)
  paper.addColorStop(0, "#ffffff")
  paper.addColorStop(1, "#ecfdf5")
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
  cast.addColorStop(0, "rgba(2, 44, 34, 0.42)")
  cast.addColorStop(1, "rgba(2, 44, 34, 0)")
  c.fillStyle = cast
  c.beginPath()
  c.moveTo(512, 196)
  c.lineTo(196, 512)
  c.lineTo(286, 512)
  c.lineTo(512, 286)
  c.closePath()
  c.fill()
  const curl = c.createLinearGradient(204, 204, 412, 412)
  curl.addColorStop(0, "#a7f3d0")
  curl.addColorStop(0.38, "#ffffff")
  curl.addColorStop(0.76, "#d1fae5")
  curl.addColorStop(1, "#6ee7b7")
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
  c.strokeStyle = "rgba(110, 231, 183, 0.7)"
  c.lineWidth = 8
  c.beginPath()
  c.roundRect(4, 4, 504, 504, 112)
  c.stroke()
  c.restore()
}

/** The background, the logo and the two sheets of paper every image shares. */
export function createArtwork() {
  const canvas = createCanvas(IMAGE_WIDTH, IMAGE_HEIGHT)
  const c = canvas.getContext("2d")
  c.fillStyle = "#f2fbf7"
  c.fillRect(0, 0, IMAGE_WIDTH, IMAGE_HEIGHT)
  c.fillStyle = "#059669"
  c.fillRect(0, 0, IMAGE_WIDTH, 10)
  drawLogo(c, 68, 66, 48)
  text(c, "Paperwork", 130, 102, 34, "#0f2920", true)
  c.save()
  c.translate(876, 305)
  c.rotate(-0.14)
  rect(c, -119, -173, 250, 332, 19, "#a7f3d0")
  c.restore()
  c.save()
  c.translate(907, 312)
  c.rotate(0.09)
  c.shadowColor = "#064e3b2e"
  c.shadowBlur = 35
  c.shadowOffsetY = 16
  rect(c, -120, -166, 250, 332, 19, "#ffffff")
  c.shadowColor = "transparent"
  rect(c, -88, -125, 70, 31, 8, "#ecfdf5")
  text(c, "PDF", -75, -103, 19, "#059669", true)
  for (let i = 0; i < 4; i++)
    rect(c, -87, -58 + i * 28, i === 3 ? 112 : 176, 8, 4, "#dce8e3")
  c.strokeStyle = "#059669"
  c.lineWidth = 4
  c.lineCap = "round"
  c.beginPath()
  c.moveTo(-70, 102)
  c.bezierCurveTo(0, 20, -40, 145, 12, 90)
  c.bezierCurveTo(40, 60, 20, 125, 82, 85)
  c.stroke()
  c.restore()
  return { canvas, c }
}

/** Splits text where a line may break: at spaces, or between words in scripts without spaces. */
function words(value: string, language: LanguageCode) {
  if (!["th", "ja", "zh"].includes(language)) return value.split(/(?<=\s)/)
  const parts: string[] = []
  const segmenter = new Intl.Segmenter(language, { granularity: "word" })
  for (const { segment, isWordLike } of segmenter.segment(value)) {
    // Punctuation stays with the word before it, so no line starts with a comma.
    if (isWordLike || !parts.length) parts.push(segment)
    else parts[parts.length - 1] += segment
  }
  return parts
}

function wrap(
  c: SKRSContext2D,
  value: string,
  width: number,
  language: LanguageCode
) {
  const lines = [""]
  for (const word of words(value, language)) {
    const line = lines[lines.length - 1] + word
    if (lines[lines.length - 1] && c.measureText(line.trimEnd()).width > width)
      lines.push(word)
    else lines[lines.length - 1] = line
  }
  return lines.map((line) => line.trim())
}

/** The largest size at which the text fits in the width and number of lines. */
function fit(
  c: SKRSContext2D,
  value: string,
  bold: boolean,
  language: LanguageCode,
  { sizes, width, lines: max }: { sizes: number[]; width: number; lines: number }
) {
  for (const size of sizes) {
    c.font = `${size}px ${fontFamily(bold, language)}`
    const lines = wrap(c, value, width, language)
    if (
      lines.length <= max &&
      lines.every((line) => c.measureText(line).width <= width)
    )
      return { size, lines }
  }
  throw new Error(`Text doesn't fit its link preview image: "${value}"`)
}

const TEXT_WIDTH = 630

export interface PageImage {
  title: string
  subtitle: string
  /** A short promise at the bottom, in a pill. */
  badge: string
  language: LanguageCode
  /** An SVG file to show on the green tile. */
  icon: string
}

export async function drawPageImage({
  title,
  subtitle,
  badge,
  language,
  icon,
}: PageImage): Promise<Buffer> {
  const { canvas, c } = createArtwork()
  // Thai stacks marks above and below the letters, so its lines need more room.
  const leading = language === "th" ? 1.4 : 1.2

  const heading = fit(c, title, true, language, {
    sizes: [68, 62, 56, 50, 46],
    width: TEXT_WIDTH,
    lines: 3,
  })
  const body = fit(c, subtitle, false, language, {
    sizes: [28, 26, 24],
    width: TEXT_WIDTH,
    lines: 3,
  })
  // Centered in the space between the logo and the badge.
  const headingHeight = heading.lines.length * heading.size * leading
  const bodyHeight = body.lines.length * body.size * 1.5
  let y = 140 + Math.max(0, (360 - headingHeight - 18 - bodyHeight) / 2)
  for (const line of heading.lines) {
    text(c, line, 68, y + heading.size, heading.size, "#0c231b", true, language)
    y += heading.size * leading
  }
  y += 18
  for (const line of body.lines) {
    text(c, line, 70, y + body.size, body.size, "#4b635a", false, language)
    y += body.size * 1.5
  }

  const label = fit(c, badge, true, language, {
    sizes: [21, 19, 17],
    width: TEXT_WIDTH - 40,
    lines: 1,
  })
  const labelWidth = c.measureText(label.lines[0]).width
  rect(c, 70, 520, labelWidth + 40, 46, 23, "#d1fae5")
  text(c, label.lines[0], 90, 550, label.size, "#047857", true, language)

  rect(c, 972, 402, 120, 120, 32, "#059669")
  c.drawImage(await loadImage(Buffer.from(icon)), 1000, 430, 64, 64)
  return canvas.encode("png")
}
