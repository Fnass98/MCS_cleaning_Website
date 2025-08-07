
import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

const CONTENT_FILE_PATH = path.join(process.cwd(), 'data', 'cms-content.json')

// Default content structure
const defaultContent = {
  company: {
    name: "MCS Cleaning and Facilities",
    tagline: "Professional Commercial Cleaning Services in London",
    phone: "+44 20 7123 4567",
    email: "info@mcscleaning.co.uk",
    address: "123 Business Park, London, EC1A 1BB"
  },
  hero: {
    title: "Professional Commercial Cleaning Services",
    subtitle: "Trusted by London's Leading Businesses",
    description: "We provide comprehensive commercial cleaning and facilities management services across London. From office cleaning to specialized healthcare facilities, we deliver exceptional results with environmentally conscious practices."
  },
  about: {
    title: "About MCS Cleaning",
    description: "MCS Cleaning and Facilities has been London's trusted partner for commercial cleaning services. We combine years of experience with modern techniques and eco-friendly products to deliver outstanding results for offices, healthcare facilities, educational institutions, and more.",
    experience: "15+ Years"
  },
  services: {
    title: "Our Services",
    subtitle: "Comprehensive Cleaning Solutions",
    items: [
      {
        name: "Office Cleaning",
        description: "Complete office cleaning and maintenance services",
        features: ["Daily cleaning", "Deep cleaning", "Carpet cleaning", "Window cleaning"]
      },
      {
        name: "Healthcare Cleaning",
        description: "Specialized cleaning for medical facilities",
        features: ["Medical grade sanitization", "Infection control", "24/7 availability", "Trained staff"]
      }
    ]
  },
  contact: {
    title: "Contact Us",
    subtitle: "Get in touch for a free quote",
    address: "123 Business Park, London, EC1A 1BB",
    phone: "+44 20 7123 4567",
    email: "info@mcscleaning.co.uk",
    hours: "Monday - Friday: 8AM - 6PM"
  },
  seo: {
    title: "MCS Cleaning - Commercial Cleaning London",
    description: "Professional commercial cleaning services in London. Office cleaning, healthcare facilities, and specialized cleaning solutions. Get a free quote today.",
    keywords: "commercial cleaning london, office cleaning, healthcare cleaning, facilities management"
  }
}

function ensureDataDirectory() {
  const dataDir = path.join(process.cwd(), 'data')
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
}

function loadContent() {
  ensureDataDirectory()
  
  if (fs.existsSync(CONTENT_FILE_PATH)) {
    try {
      const fileContent = fs.readFileSync(CONTENT_FILE_PATH, 'utf8')
      return JSON.parse(fileContent)
    } catch (error) {
      console.error('Error reading content file:', error)
      return defaultContent
    }
  }
  
  return defaultContent
}

function saveContent(content: any) {
  ensureDataDirectory()
  
  try {
    fs.writeFileSync(CONTENT_FILE_PATH, JSON.stringify(content, null, 2))
    return true
  } catch (error) {
    console.error('Error saving content file:', error)
    return false
  }
}

export async function GET() {
  try {
    const content = loadContent()
    return NextResponse.json(content)
  } catch (error) {
    return NextResponse.json({ error: 'Failed to load content' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const content = await request.json()
    const success = saveContent(content)
    
    if (success) {
      return NextResponse.json({ success: true, message: 'Content saved successfully' })
    } else {
      return NextResponse.json({ success: false, message: 'Failed to save content' }, { status: 500 })
    }
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Failed to save content' }, { status: 500 })
  }
}
