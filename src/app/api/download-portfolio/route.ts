import { NextResponse } from 'next/server';
import { readFileSync, existsSync } from 'fs';
import { join } from 'path';

export async function GET() {
  try {
    // Path to the PDF file in the public folder
    const filePath = join(process.cwd(), 'public', 'portfolio', 'Logeshwari_A_Portfolio.pdf');
    
    // Check if file exists
    if (!existsSync(filePath)) {
      console.error(`Portfolio file not found at: ${filePath}`);
      return NextResponse.json(
        { 
          error: 'Portfolio file not found',
          message: 'Please ensure the PDF is placed at: public/portfolio/Logeshwari_A_Portfolio.pdf',
          expectedPath: filePath
        },
        { status: 404 }
      );
    }
    
    // Read the file
    const fileBuffer = readFileSync(filePath);
    
    // Create response with PDF file
    const response = new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="Logeshwari_A_Portfolio.pdf"',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
      },
    });
    
    return response;
  } catch (error) {
    console.error('Error downloading portfolio:', error);
    return NextResponse.json(
      { error: 'Failed to download portfolio', details: String(error) },
      { status: 500 }
    );
  }
}
