import sharp from 'sharp'

export interface ProcessOptions {
  width?: number
  height?: number
  quality?: number
  format?: 'png' | 'jpg' | 'webp'
  removeBackground?: boolean
}

export async function processImage(buffer: Buffer, options: ProcessOptions = {}) {
  let processor = sharp(buffer)

  // Resize if dimensions provided
  if (options.width || options.height) {
    processor = processor.resize(options.width, options.height, {
      fit: 'inside',
      withoutEnlargement: true,
    })
  }

  // Convert format
  switch (options.format) {
    case 'png':
      processor = processor.png({ quality: options.quality || 90 })
      break
    case 'jpg':
      processor = processor.jpeg({ quality: options.quality || 90 })
      break
    case 'webp':
      processor = processor.webp({ quality: options.quality || 90 })
      break
  }

  const processedBuffer = await processor.toBuffer()
  const metadata = await sharp(processedBuffer).metadata()

  return {
    buffer: processedBuffer,
    width: metadata.width || 0,
    height: metadata.height || 0,
    format: metadata.format,
    size: processedBuffer.length,
  }
}

export async function getImageMetadata(buffer: Buffer) {
  const metadata = await sharp(buffer).metadata()
  return {
    width: metadata.width || 0,
    height: metadata.height || 0,
    format: metadata.format,
    size: buffer.length,
    hasAlpha: metadata.hasAlpha || false,
  }
}

export async function optimizeImage(buffer: Buffer, targetSize: number = 1024 * 1024) {
  let quality = 90
  let processedBuffer = buffer
  let size = buffer.length

  while (size > targetSize && quality > 20) {
    quality -= 10
    processedBuffer = await sharp(buffer)
      .jpeg({ quality })
      .toBuffer()
    size = processedBuffer.length
  }

  return processedBuffer
}