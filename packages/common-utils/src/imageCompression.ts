export const IMAGE_COMPRESSION_CONSTRAINTS = {
  maxSizeKB: 80,
  minQuality: 0.1,
  startQuality: 0.9,
  resizeThresholdQuality: 0.3,
  resizeFactor: 0.8,
} as const

export const IMAGE_COMPRESSION_DEFAULTS = IMAGE_COMPRESSION_CONSTRAINTS

export function compressImage(
  dataUrl: string,
  maxSizeKB: number = IMAGE_COMPRESSION_CONSTRAINTS.maxSizeKB,
): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      let width = img.width
      let height = img.height
      let quality = IMAGE_COMPRESSION_CONSTRAINTS.startQuality

      while (quality > IMAGE_COMPRESSION_CONSTRAINTS.minQuality) {
        canvas.width = width
        canvas.height = height
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve(dataUrl)
          return
        }
        ctx.drawImage(img, 0, 0, width, height)
        const compressed = canvas.toDataURL('image/jpeg', quality)
        const sizeKB = (compressed.length * 0.75) / 1024
        if (sizeKB <= maxSizeKB) {
          resolve(compressed)
          return
        }
        quality -= 0.1
        if (quality < IMAGE_COMPRESSION_CONSTRAINTS.resizeThresholdQuality) {
          width = Math.floor(width * IMAGE_COMPRESSION_CONSTRAINTS.resizeFactor)
          height = Math.floor(height * IMAGE_COMPRESSION_CONSTRAINTS.resizeFactor)
          quality = IMAGE_COMPRESSION_CONSTRAINTS.startQuality
        }
      }
      resolve(canvas.toDataURL('image/jpeg', IMAGE_COMPRESSION_CONSTRAINTS.minQuality))
    }
    img.onerror = () => resolve(dataUrl)
    img.src = dataUrl
  })
}
