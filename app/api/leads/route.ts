import { NextRequest, NextResponse } from 'next/server'

// In-memory store for demo (replace with MongoDB in production)
const leads: any[] = []

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { fullName, workEmail, companyName, teamSize, message } = body

    // Validation
    if (!fullName || !workEmail || !companyName || !teamSize) {
      return NextResponse.json(
        { error: 'Missing required fields: fullName, workEmail, companyName, teamSize' },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(workEmail)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 })
    }

    const lead = {
      id: `lead_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      fullName: fullName.trim(),
      workEmail: workEmail.trim().toLowerCase(),
      companyName: companyName.trim(),
      teamSize,
      message: message?.trim() || '',
      createdAt: new Date().toISOString(),
      status: 'new',
    }

    leads.push(lead)

    console.log('[Lead captured]', lead)

    return NextResponse.json(
      {
        success: true,
        message: 'Demo request received! We\'ll reach out within 24 hours.',
        leadId: lead.id,
      },
      { status: 201 }
    )
  } catch (err) {
    console.error('[Lead API error]', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({ leads, total: leads.length })
}
