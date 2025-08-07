
import React from 'react'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import { 
  Building2, 
  Stethoscope, 
  Home, 
  Sparkles, 
  Bed, 
  Users,
  CheckCircle,
  ArrowRight,
  Phone
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'

export default function ServicesPage() {
  const commercialServices = [
    {
      icon: Building2,
      title: 'Office Cleaning',
      description: 'Comprehensive office cleaning services to maintain a productive and healthy work environment for your team.',
      features: [
        'Daily, weekly, or monthly schedules',
        'After-hours cleaning available',
        'Desk sanitization and organization',
        'Kitchen and break room cleaning',
        'Restroom maintenance',
        'Floor care and vacuuming'
      ],
      pricing: 'From £15/hour'
    },
    {
      icon: Stethoscope,
      title: 'Healthcare Facilities',
      description: 'Specialized cleaning for GP surgeries, dental practices, and medical facilities with full CQC compliance.',
      features: [
        'CQC compliant cleaning protocols',
        'Medical-grade disinfection',
        'Infection control procedures',
        'Waiting room sanitization',
        'Clinical waste disposal',
        'Specialized equipment cleaning'
      ],
      pricing: 'From £25/hour'
    },
    {
      icon: Bed,
      title: 'Serviced Accommodation',
      description: 'Professional cleaning for Airbnb properties and serviced apartments ensuring 5-star guest experiences.',
      features: [
        'Turnover cleaning between guests',
        'Deep cleaning services',
        'Linen and towel service',
        'Inventory management',
        'Same-day availability',
        'Quality assurance checks'
      ],
      pricing: 'From £80 per clean'
    },
    {
      icon: Users,
      title: 'Communal Areas',
      description: 'Maintenance of shared spaces, lobbies, and common areas for housing associations and property management.',
      features: [
        'Lobby and entrance cleaning',
        'Stairwell maintenance',
        'Lift cleaning and sanitization',
        'Communal bathroom upkeep',
        'Window cleaning',
        'Regular inspection reports'
      ],
      pricing: 'From £200/month'
    }
  ]

  const adHocServices = [
    {
      icon: Home,
      title: 'End of Tenancy Cleaning',
      description: 'Comprehensive deep cleaning for property handovers, backed by our deposit return guarantee.',
      features: [
        'Full property deep clean',
        'Inventory checklist compliance',
        'Oven and appliance cleaning',
        'Carpet and upholstery cleaning',
        'Window cleaning (internal)',
        'Deposit back guarantee'
      ],
      pricing: 'From £150 (1-bed)'
    },
    {
      icon: Sparkles,
      title: 'Deep Cleaning',
      description: 'Intensive cleaning service for homes and commercial properties requiring comprehensive attention.',
      features: [
        'Top-to-bottom deep clean',
        'Kitchen appliance deep clean',
        'Bathroom descaling',
        'Baseboards and detailed work',
        'Light fixture cleaning',
        'Inside cabinet cleaning'
      ],
      pricing: 'From £200'
    },
    {
      icon: Sparkles,
      title: 'Carpet Cleaning',
      description: 'Professional carpet and upholstery cleaning using advanced steam cleaning equipment.',
      features: [
        'Hot water extraction method',
        'Stain removal treatment',
        'Pet odor elimination',
        'Fast drying techniques',
        'Fabric protection available',
        'Free spot cleaning touch-ups'
      ],
      pricing: 'From £3 per sqm'
    },
    {
      icon: Building2,
      title: 'Post-Construction Cleaning',
      description: 'Specialized cleaning for newly constructed or renovated properties removing all construction debris.',
      features: [
        'Dust and debris removal',
        'Window and frame cleaning',
        'Floor preparation and cleaning',
        'Paint splatter removal',
        'Fixture cleaning and polishing',
        'Final inspection clean'
      ],
      pricing: 'Quote on request'
    }
  ]

  const additionalServices = [
    'Window Cleaning (External)',
    'Jet Washing & Pressure Cleaning',
    'Landscaping & Garden Maintenance',
    'One-off Cleaning Services',
    'Emergency Cleaning Response',
    'Soft Facilities Management'
  ]

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Professional <span className="text-brand-navy">Cleaning Services</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive commercial and residential cleaning solutions across North West London 
              and surrounding areas. Fully insured, VAT registered, with 40+ 5-star reviews.
            </p>
          </div>
        </div>
      </section>

      {/* Commercial Services */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Regular <span className="text-brand-navy">Commercial Cleaning</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Ongoing cleaning services for businesses, healthcare facilities, and commercial properties.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {commercialServices?.map((service, index) => {
              const IconComponent = service?.icon
              return (
                <Card key={index} className="card-hover bg-white border shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4 mb-6">
                      <div className="p-3 bg-brand-navy rounded-lg flex-shrink-0">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">{service?.title}</h3>
                        <div className="text-brand-navy font-semibold text-lg mb-3">{service?.pricing}</div>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {service?.description}
                    </p>
                    
                    <div className="space-y-2 mb-6">
                      {service?.features?.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    <Link href="/quote">
                      <Button className="w-full btn-primary flex items-center justify-center space-x-2">
                        <span>Get Quote</span>
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Ad Hoc Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              One-Time & <span className="text-brand-navy">Specialist Services</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Specialized cleaning services for residential and commercial properties requiring one-time or periodic attention.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {adHocServices?.map((service, index) => {
              const IconComponent = service?.icon
              return (
                <Card key={index} className="card-hover bg-white border shadow-lg">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4 mb-6">
                      <div className="p-3 bg-brand-navy rounded-lg flex-shrink-0">
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">{service?.title}</h3>
                        <div className="text-brand-navy font-semibold text-lg mb-3">{service?.pricing}</div>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-4 leading-relaxed">
                      {service?.description}
                    </p>
                    
                    <div className="space-y-2 mb-6">
                      {service?.features?.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center text-sm text-gray-600">
                          <CheckCircle className="w-4 h-4 text-green-500 mr-3 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>

                    <Link href="/quote">
                      <Button className="w-full btn-primary flex items-center justify-center space-x-2">
                        <span>Get Quote</span>
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Additional <span className="text-brand-navy">Specialist Services</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We also provide a range of additional cleaning and facilities management services.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-12">
            {additionalServices?.map((service, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-lg hover:bg-brand-navy/5 transition-colors duration-200">
                <span className="font-medium text-gray-700">{service}</span>
              </div>
            ))}
          </div>

          <div className="text-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
              <Link href="/quote">
                <Button className="w-full btn-primary flex items-center justify-center space-x-2">
                  <span>Get Free Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <a href="tel:+44">
                <Button variant="outline" className="w-full btn-secondary flex items-center justify-center space-x-2">
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
