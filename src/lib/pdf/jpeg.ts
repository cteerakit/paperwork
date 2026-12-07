/** Browser JPEG re-encoding for compression. Works on the main thread and in workers. */

/**
 * Drops Exif and color profile segments (APP1 and APP2). PDFs ignore the rotation and profile stored
 * inside a JPEG, but browsers apply them, which would turn the picture or shift its colors.
 */
export function withoutMetadata(jpeg: Uint8Array) {
  const kept = [jpeg.subarray(0, 2)]
  let at = 2
  // Segments are FF, a marker, then a 2-byte length that counts itself. Picture data starts at FF DA.
  while (at + 4 <= jpeg.length && jpeg[at] === 0xff && jpeg[at + 1] !== 0xda) {
    if (jpeg[at + 1] === 0xff) {
      at++ // Padding before a marker.
      continue
    }
    const end = at + 2 + ((jpeg[at + 2] << 8) | jpeg[at + 3])
    if (jpeg[at + 1] !== 0xe1 && jpeg[at + 1] !== 0xe2) kept.push(jpeg.subarray(at, end))
    at = end
  }
  kept.push(jpeg.subarray(at))

  const result = new Uint8Array(kept.reduce((total, part) => total + part.length, 0))
  let offset = 0
  for (const part of kept) {
    result.set(part, offset)
    offset += part.length
  }
  return result
}

/** Re-encodes a JPEG in the browser, scaled down to fit `maxSize` pixels. */
export async function recodeJpeg(jpeg: Uint8Array, maxSize: number, quality: number) {
  try {
    const bitmap = await createImageBitmap(new Blob([withoutMetadata(jpeg) as BlobPart], { type: "image/jpeg" }))
    const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height))
    const width = Math.max(1, Math.round(bitmap.width * scale))
    const height = Math.max(1, Math.round(bitmap.height * scale))
    const canvas = new OffscreenCanvas(width, height)
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, width, height)
    bitmap.close()
    const blob = await canvas.convertToBlob({ type: "image/jpeg", quality })
    return { bytes: new Uint8Array(await blob.arrayBuffer()), width, height }
  } catch {
    return null
  }
}
