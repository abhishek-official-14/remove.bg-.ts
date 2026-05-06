import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { processBatch } from '@/lib/background-removal'
import JSZip from 'jszip'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession()
    
    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }
    
    const formData = await request.formData()
    const files = formData.getAll('images') as File[]
    
    if (!files || files.length === 0) {
      return NextResponse.json({ error: 'No images provided' }, { status: 400 })
    }
    
    // Process all images
    const processedImages = await processBatch(files)
    
    // Create ZIP file
    const zip = new JSZip()
    processedImages.forEach((result, index) => {
      zip.file(`processed_${index + 1}.png`, result.processedBlob)
    })
    
    const zipBlob = await zip.generateAsync({ type: 'blob' })
    
    return new NextResponse(zipBlob, {
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': 'attachment; filename="processed_images.zip"',
      },
    })
  } catch (error) {
    console.error('Batch processing error:', error)
    return NextResponse.json(
      { error: 'Failed to process batch' },
      { status: 500 }
    )
  }
}