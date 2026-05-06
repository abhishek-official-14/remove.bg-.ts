interface ProcessResult {
  processedBlob: Blob
  width: number
  height: number
  processingTime: number
}

export async function processImage(file: File): Promise<ProcessResult> {
  const startTime = Date.now()
  
  // Create form data for API request
  const formData = new FormData()
  formData.append('image', file)
  formData.append('size', 'auto')
  
  try {
    // Call our API route (which will handle the actual AI processing)
    const response = await fetch('/api/remove-background', {
      method: 'POST',
      body: formData,
    })
    
    if (!response.ok) {
      throw new Error(`Processing failed: ${response.statusText}`)
    }
    
    const processedBlob = await response.blob()
    const processingTime = Date.now() - startTime
    
    // Get image dimensions
    const img = new Image()
    const dimensions = await new Promise<{ width: number; height: number }>((resolve) => {
      img.onload = () => {
        resolve({ width: img.width, height: img.height })
      }
      img.src = URL.createObjectURL(processedBlob)
    })
    
    return {
      processedBlob,
      width: dimensions.width,
      height: dimensions.height,
      processingTime,
    }
  } catch (error) {
    console.error('Background removal error:', error)
    throw error
  }
}

export async function processBatch(files: File[]): Promise<ProcessResult[]> {
  const results: ProcessResult[] = []
  
  for (const file of files) {
    try {
      const result = await processImage(file)
      results.push(result)
    } catch (error) {
      console.error(`Failed to process ${file.name}:`, error)
      // Continue with next file
    }
  }
  
  return results
}