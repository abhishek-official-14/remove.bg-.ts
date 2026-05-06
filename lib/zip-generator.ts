import JSZip from 'jszip'

export async function generateZipFile(files: { name: string; data: Blob | Buffer }[]): Promise<Blob> {
  const zip = new JSZip()

  for (const file of files) {
    zip.file(file.name, file.data)
  }

  const zipBlob = await zip.generateAsync({ type: 'blob' })
  return zipBlob
}

export async function generateZipFromUrls(urls: { name: string; url: string }[]): Promise<Blob> {
  const zip = new JSZip()

  for (const item of urls) {
    const response = await fetch(item.url)
    const blob = await response.blob()
    zip.file(item.name, blob)
  }

  const zipBlob = await zip.generateAsync({ type: 'blob' })
  return zipBlob
}

export function downloadZip(zipBlob: Blob, filename: string = 'images.zip') {
  const url = URL.createObjectURL(zipBlob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}