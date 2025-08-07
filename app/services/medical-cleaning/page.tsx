
import React from 'react'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import { 
  Stethoscope, 
  Shield, 
  CheckCircle, 
  Award,
  Clock,
  Phone
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

export const metadata = {
  title: 'Medical Cleaning Services - CQC Compliant Healthcare Cleaning | MCS Cleaning',
  description: 'Professional CQC compliant medical cleaning services across North West London. GP surgeries, dental practices, care homes. Fully insured. Call 07385 813282.',
  keywords: 'medical cleaning, CQC compliant cleaning, healthcare facility cleaning, GP surgery cleaning, dental practice cleaning, care home cleaning, medical center cleaning'
}

export default function MedicalCleaningPage() {
  const medicalServices = [
    {
      title: 'GP Surgery Cleaning',
      description: 'Comprehensive cleaning services for general practice surgeries, maintaining the highest standards of hygiene and infection control.',
      features: [
        'Consultation room deep cleaning',
        'Waiting area sanitization',
        'Medical equipment cleaning',
        'Waste management protocols'
      ]
    },
    {
      title: 'Dental Practice Cleaning',
      description: 'Specialized cleaning for dental practices, ensuring sterile environments and compliance with dental hygiene standards.',
      features: [
        'Surgery room sterilization',
        'Dental equipment cleaning',
        'X-ray room maintenance',
        'Reception area cleaning'
      ]
    },
    {
      title: 'Care Home Cleaning',
      description: 'Compassionate and thorough cleaning services for care homes, creating safe and comfortable environments for residents.',
      features: [
        'Resident room cleaning',
        'Common area sanitization',
        'Kitchen deep cleaning',
        'Bathroom hygiene maintenance'
      ]
    },
    {
      title: 'Medical Center Cleaning',
      description: 'Professional cleaning services for multi-purpose medical centers and healthcare facilities.',
      features: [
        'Multi-specialty room cleaning',
        'Laboratory sanitization',
        'Administrative area cleaning',
        'Emergency response cleaning'
      ]
    }
  ]

  const cqcCompliance = [
    'Infection Prevention and Control protocols',
    'Safe and effective care practices',
    'Well-led cleaning procedures',
    'Responsive to patient needs',
    'Caring approach to healthcare environments'
  ]

  const serviceAreas = [
    'Harrow', 'Watford', 'Rickmansworth', 'Northwood', 
    'Pinner', 'Wembley', 'Kenton', 'Stanmore', 
    'Edgware', 'Hatch End', 'Rayners Lane', 'Harrow Weald'
  ]

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 text-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <Stethoscope className="h-16 w-16 text-gold-500" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Medical Cleaning Services
                <span className="text-gold-500 block">CQC Compliant</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-200">
                Professional, CQC compliant medical facility cleaning across North West London. 
                Ensuring the highest standards of hygiene and infection control.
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

        {/* CQC Compliance Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="flex justify-center mb-6">
                <Shield className="h-12 w-12 text-gold-500" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                CQC Compliant Cleaning Standards
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our medical cleaning services meet and exceed Care Quality Commission standards, 
                ensuring your healthcare facility maintains the highest levels of cleanliness and safety.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
              {cqcCompliance.map((standard, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <Award className="h-8 w-8 text-gold-500 mx-auto mb-4" />
                    <p className="text-sm font-medium text-navy-900">{standard}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Medical Services */}
        <section className="bg-gray-50 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Our Medical Cleaning Services
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Specialized cleaning services tailored to different types of healthcare facilities, 
                each with unique requirements and compliance standards.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {medicalServices.map((service, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow bg-white">
                  <CardHeader>
                    <CardTitle className="text-navy-900 text-xl">
                      {service.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-6">{service.description}</p>
                    <div className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
                  Why Choose MCS for Medical Cleaning?
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-navy-900 mb-1">CQC Compliance</h3>
                      <p className="text-gray-600">All our medical cleaning meets CQC standards and regulations.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-navy-900 mb-1">Fully Insured</h3>
                      <p className="text-gray-600">£6 million public liability insurance for complete peace of mind.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-navy-900 mb-1">Trained Staff</h3>
                      <p className="text-gray-600">All staff trained in medical facility cleaning and infection control.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-navy-900 mb-1">Flexible Scheduling</h3>
                      <p className="text-gray-600">Out-of-hours cleaning to minimize disruption to patient care.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-navy-900 mb-1">Local Service</h3>
                      <p className="text-gray-600">Based in North West London, serving local healthcare facilities.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-navy-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-navy-900 mb-6">Service Areas</h3>
                <div className="grid grid-cols-2 gap-3">
                  {serviceAreas.map((area, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-gold-500" />
                      <span className="text-navy-800">{area}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-4 bg-white rounded-lg border-l-4 border-gold-500">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-5 w-5 text-navy-600" />
                    <span className="font-semibold text-navy-900">Emergency Response</span>
                  </div>
                  <p className="text-navy-700 text-sm">
                    24/7 emergency medical cleaning services available for urgent situations.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CQC Training Call-out */}
        <section className="bg-gold-50 py-16">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-gold-500">
                <div className="flex items-center justify-center mb-4">
                  <Award className="h-12 w-12 text-gold-500" />
                </div>
                <h3 className="text-2xl font-bold text-navy-900 mb-4">
                  CQC Inspector Trained Team
                </h3>
                <p className="text-gray-600 mb-6">
                  Our healthcare cleaning team has undergone intensive training with a certified CQC inspector, 
                  including a personal recommendation letter. Learn more about our advanced training and compliance standards.
                </p>
                <Button asChild className="bg-navy-900 hover:bg-navy-800 text-white">
                  <Link href="/healthcare-cleaning">
                    <Stethoscope className="h-5 w-5 mr-2" />
                    See Our CQC Training & Testimonial
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-navy-900 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Need CQC Compliant Medical Cleaning?
            </h2>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Contact us today for a free consultation and quote for your medical facility cleaning needs.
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
