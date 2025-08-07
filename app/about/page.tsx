
import React from 'react'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import { 
  Shield, 
  Award, 
  Users, 
  CheckCircle, 
  Star,
  Clock,
  Leaf,
  Phone,
  ArrowRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'

export default function AboutPage() {
  const credentials = [
    {
      icon: Shield,
      title: 'Fully Insured & Bonded',
      description: '£2M public liability insurance coverage',
      detail: 'Complete protection for your property and our team'
    },
    {
      icon: Award,
      title: 'VAT Registered Business',
      description: 'VAT Registration: 487 5861 29',
      detail: 'Professional business credentials you can trust'
    },
    {
      icon: Star,
      title: '40+ Five-Star Reviews',
      description: 'Consistently rated 5 stars by clients',
      detail: '100% customer satisfaction track record'
    },
    {
      icon: CheckCircle,
      title: 'CQC Compliant',
      description: 'Healthcare facility cleaning standards',
      detail: 'Meeting Care Quality Commission requirements'
    }
  ]

  const values = [
    {
      icon: Award,
      title: 'Quality & Professionalism',
      description: 'We take immense pride in our work quality and maintain the highest professional standards. Our team of dedicated professionals brings wealth of training and experience to every job.'
    },
    {
      icon: Leaf,
      title: 'Sustainability Commitment',
      description: 'We prioritize eco-friendly practices with environmentally responsible cleaning products and methods. We actively work to reduce our ecological footprint through waste reduction and energy-efficient practices.'
    },
    {
      icon: Clock,
      title: 'Technology Integration',
      description: 'We embrace cutting-edge innovations and invest in the latest cleaning technologies, advanced equipment, and sophisticated scheduling systems to deliver superior cleaning experiences.'
    },
    {
      icon: Users,
      title: 'Customer-Centric Approach',
      description: 'We work closely with our clients, especially new businesses, ensuring satisfaction and accommodating unique needs. Our dedication to quality and customer satisfaction sets us apart.'
    }
  ]

  const timeline = [
    {
      year: '2014',
      title: 'Company Founded',
      description: 'MCS Cleaning & Facilities established in North West London'
    },
    {
      year: '2016',
      title: 'Healthcare Specialization',
      description: 'Developed CQC compliant cleaning protocols for healthcare facilities'
    },
    {
      year: '2019',
      title: 'Sustainability Focus',
      description: 'Introduced eco-friendly cleaning products and sustainable practices'
    },
    {
      year: '2022',
      title: 'Technology Integration',
      description: 'Implemented advanced scheduling and client communication systems'
    },
    {
      year: '2024',
      title: '500+ Happy Clients',
      description: 'Celebrating a decade of excellence with 40+ five-star reviews'
    }
  ]

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              About <span className="text-brand-navy">MCS Cleaning & Facilities</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              More than just a cleaning company. We're your trusted partner in maintaining professional, 
              clean, and healthy environments across North West London since 2014.
            </p>
          </div>

          {/* Trust Indicators */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-white rounded-xl shadow-md">
              <div className="text-3xl font-bold text-brand-navy mb-2">10+</div>
              <div className="text-sm text-gray-600">Years Experience</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-md">
              <div className="text-3xl font-bold text-brand-navy mb-2">500+</div>
              <div className="text-sm text-gray-600">Happy Clients</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-md">
              <div className="text-3xl font-bold text-brand-navy mb-2">40+</div>
              <div className="text-sm text-gray-600">5-Star Reviews</div>
            </div>
            <div className="text-center p-6 bg-white rounded-xl shadow-md">
              <div className="text-3xl font-bold text-brand-navy mb-2">24/7</div>
              <div className="text-sm text-gray-600">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Elevating Standards in Commercial Cleaning
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Since 2014, MCS Cleaning & Facilities has been setting new standards in the commercial 
                  cleaning industry across North West London and surrounding areas. We've built our 
                  reputation on trust, integrity, and unwavering commitment to quality.
                </p>
                <p>
                  What started as a local cleaning service has grown into a trusted partner for businesses, 
                  healthcare facilities, and property managers throughout the region. Our success is built 
                  on our team of dedicated professionals who bring wealth of training and experience to every job.
                </p>
                <p>
                  We take immense pride in our work and understand that in today's modern, fast-paced lifestyle, 
                  you need a cleaning service that's reliable, flexible, and delivers exceptional results every time.
                </p>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-brand-navy/5 rounded-xl p-6">
                <h3 className="font-semibold text-brand-navy mb-3">Our Mission</h3>
                <p className="text-gray-600 text-sm">
                  To provide bespoke, hassle-free cleaning solutions that exceed expectations and create 
                  healthier, more productive environments for our clients.
                </p>
              </div>
              
              <div className="bg-green-50 rounded-xl p-6">
                <h3 className="font-semibold text-green-700 mb-3">Our Vision</h3>
                <p className="text-gray-600 text-sm">
                  To be the leading commercial cleaning company in North West London, recognized for 
                  our innovation, sustainability, and exceptional customer service.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credentials */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Professional <span className="text-brand-navy">Credentials</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We maintain the highest professional standards with comprehensive insurance, 
              business registration, and industry compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {credentials?.map((credential, index) => {
              const IconComponent = credential?.icon
              return (
                <Card key={index} className="card-hover bg-white border-0 shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="p-3 bg-brand-navy rounded-lg flex-shrink-0">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{credential?.title}</h3>
                        <div className="text-brand-navy font-medium mb-2">{credential?.description}</div>
                        <p className="text-gray-600 text-sm">{credential?.detail}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our Core <span className="text-brand-navy">Values</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do and shape our relationships with clients and community.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {values?.map((value, index) => {
              const IconComponent = value?.icon
              return (
                <Card key={index} className="card-hover bg-white border shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4 mb-4">
                      <div className="p-3 bg-brand-navy/10 rounded-lg flex-shrink-0">
                        <IconComponent className="w-6 h-6 text-brand-navy" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900">{value?.title}</h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">{value?.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Our <span className="text-brand-navy">Journey</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              A decade of growth, innovation, and excellence in the cleaning industry.
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-brand-navy/20"></div>
            
            <div className="space-y-12">
              {timeline?.map((item, index) => (
                <div key={index} className="relative flex items-center">
                  <div className={`flex-1 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8'}`}>
                    <div className="bg-white rounded-lg shadow-lg p-6">
                      <div className="text-2xl font-bold text-brand-navy mb-2">{item?.year}</div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{item?.title}</h3>
                      <p className="text-gray-600">{item?.description}</p>
                    </div>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-brand-navy rounded-full border-4 border-white shadow-lg"></div>
                  
                  <div className="flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-brand-navy text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Experience the MCS Difference?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Join 40+ satisfied clients who trust us for their cleaning needs. 
            Get your free, no-obligation quote today.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/quote">
              <Button className="bg-white text-brand-navy hover:bg-gray-100 px-8 py-3 text-lg flex items-center space-x-2">
                <span>Get Free Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <a href="tel:+44">
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-brand-navy px-8 py-3 text-lg flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
