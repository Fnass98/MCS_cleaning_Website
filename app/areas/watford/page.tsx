
import React from 'react'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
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
  title: 'Commercial Cleaning Watford - Office & Medical Cleaning Services | MCS Cleaning',
  description: 'Professional commercial cleaning services in Watford. Office cleaning, medical facility cleaning, end of tenancy cleaning. Fully insured & CQC compliant. Call 07385 813282.',
  keywords: 'commercial cleaning Watford, office cleaning Watford, medical cleaning Watford, CQC compliant cleaning Watford, professional cleaners Watford, end of tenancy cleaning Watford'
}

export default function WatfordCleaningPage() {
  const services = [
    {
      icon: Building2,
      title: 'Office Cleaning Watford',
      description: 'Professional office cleaning services throughout Watford town center and surrounding business districts.',
      areas: ['Watford Town Centre', 'Business Parks', 'Corporate Offices', 'Co-working Spaces']
    },
    {
      icon: Stethoscope,
      title: 'Medical Cleaning Watford',
      description: 'CQC compliant medical facility cleaning for healthcare practices across Watford.',
      areas: ['GP Surgeries', 'Dental Practices', 'Care Homes', 'Medical Centers']
    },
    {
      icon: Home,
      title: 'End of Tenancy Cleaning',
      description: 'Comprehensive end of tenancy cleaning services for Watford properties.',
      areas: ['Residential Properties', 'Commercial Lets', 'Airbnb Properties', 'Student Accommodation']
    },
    {
      icon: Users,
      title: 'Communal Area Cleaning',
      description: 'Regular cleaning of communal areas in Watford residential and commercial buildings.',
      areas: ['Entrance Halls', 'Stairwells', 'Corridors', 'Lift Areas']
    }
  ]

  const benefits = [
    'Fully insured up to £6 million',
    'CQC compliant cleaning standards',
    'Flexible scheduling options',
    'Local Watford knowledge',
    'Eco-friendly cleaning products',
    '40+ five-star Google reviews'
  ]

  const testimonials = [
    {
      name: 'Mark Williams',
      business: 'Watford Business Centre',
      review: 'Outstanding cleaning service. Our office complex has never looked better. Professional team and excellent value.',
      rating: 5
    },
    {
      name: 'Dr. Emily Roberts',
      business: 'Watford Medical Practice',
      review: 'CQC compliant cleaning that we can rely on. MCS Cleaning understands the standards required for medical facilities.',
      rating: 5
    }
  ]

  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 text-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Commercial Cleaning Services
                <span className="text-gold-500 block">in Watford</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-200">
                Professional, insured, and CQC compliant cleaning services throughout Watford, 
                Nascot Wood, Cassiobury, and surrounding areas.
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
                Our Watford Cleaning Services
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We provide comprehensive commercial cleaning services throughout Watford, 
                serving businesses from the town center to Cassiobury and beyond.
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

        {/* Why Choose Us for Watford */}
        <section className="bg-gray-50 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
                  Why Choose MCS Cleaning in Watford?
                </h2>
                <p className="text-xl text-gray-600 mb-8">
                  As a local cleaning company serving Watford since November 2023, we provide 
                  reliable commercial cleaning services tailored to local business needs.
                </p>
                
                <div className="grid gap-4">
                  {benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="bg-navy-900 hover:bg-navy-800">
                    <Link href="/quote">Get Your Free Quote</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href="/contact">Contact Us Today</Link>
                  </Button>
                </div>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold text-navy-900 mb-6">Service Areas in Watford</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    'Watford Town Centre',
                    'Nascot Wood',
                    'Cassiobury',
                    'West Watford',
                    'North Watford',
                    'Oxhey',
                    'Holywell',
                    'Garston'
                  ].map((area, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-gold-500" />
                      <span className="text-gray-700">{area}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-navy-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Clock className="h-5 w-5 text-navy-600" />
                    <span className="font-semibold text-navy-900">Service Hours</span>
                  </div>
                  <p className="text-navy-700">Monday - Friday: 8:00 AM - 6:00 PM</p>
                  <p className="text-navy-700">Saturday: 9:00 AM - 4:00 PM</p>
                  <p className="text-navy-700">Emergency cleaning available 24/7</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                What Watford Clients Say
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="bg-white shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-gold-500 text-gold-500" />
                      ))}
                    </div>
                    <p className="text-gray-600 mb-4 italic">"{testimonial.review}"</p>
                    <div>
                      <p className="font-semibold text-navy-900">{testimonial.name}</p>
                      <p className="text-sm text-gray-500">{testimonial.business}</p>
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
              Ready for Professional Cleaning in Watford?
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
