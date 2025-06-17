import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, message } = body;
    
    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }
    
    // In a real application, you would:
    // 1. Send an email notification
    // 2. Store the contact request in a database
    // 3. Potentially integrate with a CRM
    
    // For now, we'll just log the data and return a success response
    console.log('Contact form submission:', { name, email, company, message });
    
    return NextResponse.json(
      { success: true, message: 'Contact request received' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing contact form:', error);
    return NextResponse.json(
      { error: 'Failed to process contact request' },
      { status: 500 }
    );
  }
}
