
import { NextRequest, NextResponse } from 'next/server'

const CMS_PASSWORD = 'mcscms2024' // Change this password!

export async function POST(request: NextRequest) {
  try {
    const { password } = await request.json()

    if (password === CMS_PASSWORD) {
      return NextResponse.json({ success: true, message: 'Authentication successful' })
    } else {
      return NextResponse.json({ success: false, message: 'Invalid password' }, { status: 401 })
    }
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Authentication failed' }, { status: 500 })
  }
}
