
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      name, 
      email, 
      phone, 
      serviceType, 
      propertyType, 
      frequency, 
      bedrooms, 
      bathrooms,
      squareFootage,
      message,
      estimatedPrice
    } = body

    // Validate required fields
    if (!name || !email || !serviceType) {
      return NextResponse.json(
        { error: 'Name, email, and service type are required' },
        { status: 400 }
      )
    }

    // Save quote request to database
    const quoteRequest = await prisma.quoteRequest.create({
      data: {
        name,
        email,
        phone: phone || null,
        serviceType,
        propertyType: propertyType || null,
        frequency: frequency || null,
        bedrooms: bedrooms ? parseInt(bedrooms) : null,
        bathrooms: bathrooms ? parseInt(bathrooms) : null,
        squareFootage: squareFootage || null,
        message: message || null,
        estimatedPrice: estimatedPrice || null,
        status: 'pending'
      }
    })

    return NextResponse.json({
      success: true,
      message: 'Quote request submitted successfully',
      id: quoteRequest.id,
      estimatedPrice: estimatedPrice
    })

  } catch (error) {
    console.error('Quote request error:', error)
    return NextResponse.json(
      { error: 'Failed to submit quote request' },
      { status: 500 }
    )
  } finally {
    await prisma.$disconnect()
  }
}
