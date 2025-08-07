
import React from 'react'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import { 
  Building2, 
  Users, 
  CheckCircle, 
  Clock,
  Phone,
  Shield,
  Star
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

export const metadata = {
  title: 'Office Cleaning Services - Professional Commercial Cleaning | MCS Cleaning',
  description: 'Professional office cleaning services across North West London. Daily, weekly, and monthly schedules. Fully insured & reliable. Call 07385 813282 for a free quote.',
  keywords: 'office cleaning, commercial cleaning, workplace cleaning, professional office cleaners, North West London office cleaning, Harrow office cleaning, Watford office cleaning'
}

export default function OfficeCleaningPage() {
  const officeServices = [
    {
      title: 'Daily Office Cleaning',
      description: 'Comprehensive daily cleaning services to maintain a professional workplace environment.',
      features: [
        'Desk and workstation cleaning',
        'Floor vacuuming and mopping',
        'Bathroom sanitization',
        'Kitchen and break room cleaning',
        'Trash removal and recycling',
        'Window and glass cleaning'
      ]
    },
    {
      title: 'Weekly Deep Cleaning',
      description: 'Thorough weekly cleaning services for offices that need less frequent but comprehensive cleaning.',
      features: [
        'Deep carpet cleaning',
        'Detailed dusting and polishing',
        'Kitchen appliance cleaning',
        'Conference room maintenance',
        'Storage area organization',
        'Light fixture cleaning'
      ]
    },
    {
      title: 'After-Hours Cleaning',
      description: 'Convenient after-hours cleaning services that won\'t disrupt your business operations.',
      features: [
        'Evening and night cleaning',
        'Weekend cleaning services',
        'Early morning cleaning',
        'Flexible scheduling',
        'Secure key holding',
        'Minimal disruption guarantee'
      ]
    },
    {
      title: 'Specialized Office Areas',
      description: 'Specialized cleaning for unique office spaces and high-traffic areas.',
      features: [
        'Reception area maintenance',
        'Executive office cleaning',
        'IT equipment cleaning',
        'Meeting room preparation',
        'Kitchen deep sanitization',
        'Lobby and entrance cleaning'
      ]
    }
  ]

  const benefits = [
    {
      icon: Users,
      title: 'Improved Productivity',
      description: 'A clean workplace boosts employee morale and productivity.'
    },
    {
      icon: Shield,
      title: 'Health & Safety',
      description: 'Regular cleaning reduces germs and creates a healthier work environment.'
    },
    {
      icon: Building2,
      title: 'Professional Image',
      description: 'Maintain a professional appearance for clients and visitors.'
    },
    {
      icon: Clock,
      title: 'Flexible Scheduling',
      description: 'Cleaning schedules that work around your business hours.'
    }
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
                <Building2 className="h-16 w-16 text-gold-500" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Professional Office Cleaning
                <span className="text-gold-500 block">Services</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-200">
                Comprehensive office cleaning services across North West London. 
                Daily, weekly, and monthly schedules available to suit your business needs.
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

        {/* Office Services */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Our Office Cleaning Services
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                From daily maintenance to deep cleaning, we provide comprehensive office cleaning 
                services tailored to your business requirements and schedule.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {officeServices.map((service, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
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

        {/* Benefits Section */}
        <section className="bg-gray-50 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Benefits of Professional Office Cleaning
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Professional office cleaning provides numerous benefits beyond just a clean workspace.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow bg-white">
                  <CardContent className="p-6">
                    <benefit.icon className="h-12 w-12 text-gold-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-navy-900 mb-2">{benefit.title}</h3>
                    <p className="text-gray-600">{benefit.description}</p>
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
                  Why Choose MCS for Office Cleaning?
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-navy-900 mb-1">Fully Insured & Bonded</h3>
                      <p className="text-gray-600">£6 million public liability insurance and bonded staff for your peace of mind.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-navy-900 mb-1">Flexible Scheduling</h3>
                      <p className="text-gray-600">Daily, weekly, monthly, or one-off cleaning services to fit your schedule.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-navy-900 mb-1">Professional Staff</h3>
                      <p className="text-gray-600">Trained, uniformed, and professional cleaning staff.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-navy-900 mb-1">Eco-Friendly Products</h3>
                      <p className="text-gray-600">Environmentally responsible cleaning products and methods.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-navy-900 mb-1">Local Service</h3>
                      <p className="text-gray-600">Based in North West London, serving local businesses since 2023.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-navy-50 p-8 rounded-lg">
                <h3 className="text-2xl font-bold text-navy-900 mb-6">Office Cleaning Areas</h3>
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
                    <Star className="h-5 w-5 text-gold-500" />
                    <span className="font-semibold text-navy-900">Customer Satisfaction</span>
                  </div>
                  <p className="text-navy-700 text-sm">
                    40+ five-star Google reviews from satisfied office cleaning clients.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-navy-900 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready for Professional Office Cleaning?
            </h2>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Get your free, no-obligation quote today. Transform your workplace with professional cleaning services.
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
