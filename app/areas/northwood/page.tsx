
import React from 'react'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import LocalBusinessSchema from '@/components/local-business-schema'
import { 
  MapPin, 
  Phone, 
  Mail, 
  Star, 
  CheckCircle, 
  Building2,
  Stethoscope,
  Home,
  Users,
  Clock,
  Shield
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

export const metadata = {
  title: 'Commercial Cleaning Northwood - Office & Medical Cleaning | MCS Cleaning',
  description: 'Professional commercial cleaning services in Northwood. Office cleaning, medical facility cleaning, end of tenancy cleaning. Fully insured & CQC compliant. Call 07385 813282.',
  keywords: 'commercial cleaning Northwood, office cleaning Northwood, medical cleaning Northwood, CQC compliant cleaning Northwood, professional cleaners Northwood'
}

export default function NorthwoodCleaningPage() {
  const services = [
    {
      icon: Building2,
      title: 'Office Cleaning Northwood',
      description: 'Professional office cleaning services throughout Northwood and Northwood Hills.',
      areas: ['Business Centers', 'Corporate Offices', 'Small Businesses', 'Co-working Spaces']
    },
    {
      icon: Stethoscope,
      title: 'Medical Cleaning Northwood',
      description: 'CQC compliant medical facility cleaning for healthcare practices in Northwood.',
      areas: ['GP Surgeries', 'Dental Practices', 'Care Homes', 'Medical Centers']
    },
    {
      icon: Home,
      title: 'End of Tenancy Cleaning',
      description: 'Comprehensive end of tenancy cleaning services for Northwood properties.',
      areas: ['Residential Properties', 'Commercial Lets', 'Airbnb Properties', 'Student Accommodation']
    },
    {
      icon: Users,
      title: 'Communal Area Cleaning',
      description: 'Regular cleaning of communal areas in Northwood residential and commercial buildings.',
      areas: ['Entrance Halls', 'Stairwells', 'Corridors', 'Lift Areas']
    }
  ]

  return (
    <div className="min-h-screen">
      <LocalBusinessSchema area="Northwood" />
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 text-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Commercial Cleaning Services
                <span className="text-gold-500 block">in Northwood</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-200">
                Professional, insured, and CQC compliant cleaning services throughout Northwood, 
                Northwood Hills, Eastbury, and Mount Vernon.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="bg-gold-500 hover:bg-gold-600 text-navy-900">
                  <Link href="/quote">Get Free Quote</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-navy-900">
                  <Link href="tel:+447385813282">Call: 07385 813282</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Our Northwood Cleaning Services
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We provide comprehensive commercial cleaning services throughout Northwood, 
                from Northwood Hills to Mount Vernon and surrounding areas.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-navy-900">
                      <service.icon className="h-6 w-6 text-gold-500" />
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{service.description}</p>
                    <div className="grid grid-cols-2 gap-2">
                      {service.areas.map((area, areaIndex) => (
                        <div key={areaIndex} className="flex items-center gap-2 text-sm text-gray-600">
                          <CheckCircle className="h-4 w-4 text-green-500" />
                          {area}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-navy-900 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready for Professional Cleaning in Northwood?
            </h2>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Get your free, no-obligation quote today. Local, reliable, and fully insured cleaning services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-gold-500 hover:bg-gold-600 text-navy-900">
                <Link href="tel:+447385813282">
                  <Phone className="h-5 w-5 mr-2" />
                  Call: 07385 813282
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-navy-900">
                <Link href="/quote">
                  Get Free Quote
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
