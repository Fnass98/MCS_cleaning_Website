
import React from 'react'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import LocalBusinessSchema from '@/components/local-business-schema'
import WhatsAppButton from '@/components/whatsapp-button'
import { 
  Building2, 
  CheckCircle, 
  Clock,
  Phone,
  Shield,
  Star,
  Award,
  Users,
  Home,
  Target,
  TrendingUp,
  Calendar
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

export const metadata = {
  title: 'End of Tenancy Cleaning for Estate Agents & Property Managers | MCS Cleaning',
  description: 'Professional end of tenancy cleaning services for estate agents and property managers in North West London. Fast turnaround, deposit guarantee. Call 07385 813282.',
  keywords: 'estate agent cleaning, property manager cleaning, end of tenancy cleaning, lettings cleaning, property handover cleaning, tenancy cleaning Harrow, property cleaning services'
}

export default function EstateAgentsPage() {
  const partnershipBenefits = [
    {
      title: 'Fast Property Turnaround',
      description: 'Get properties ready for new tenants quickly with our same-day and next-day cleaning services.',
      icon: Clock,
      stats: 'Same day service available'
    },
    {
      title: 'Deposit Protection',
      description: 'Our cleaning meets landlord standards, protecting tenant deposits and reducing disputes.',
      icon: Shield,
      stats: '98% deposit recovery rate'
    },
    {
      title: 'Volume Discounts',
      description: 'Special rates for estate agents and property managers with multiple properties.',
      icon: TrendingUp,
      stats: 'Up to 20% discount'
    },
    {
      title: 'Flexible Scheduling',
      description: 'Work around your viewing schedules with flexible booking and out-of-hours service.',
      icon: Calendar,
      stats: '7 days a week availability'
    }
  ]

  const cleaningServices = [
    {
      title: 'Standard End of Tenancy Clean',
      description: 'Complete property cleaning to letting standards',
      duration: '4-6 hours',
      ideal: 'Studio to 2-bed properties',
      features: [
        'All rooms deep cleaned',
        'Kitchen appliances cleaned',
        'Bathroom sanitized',
        'Windows cleaned (interior)',
        'Floor cleaning and mopping',
        'Light fixtures cleaned'
      ]
    },
    {
      title: 'Deep Clean Package',
      description: 'Intensive cleaning for challenging properties',
      duration: '6-8 hours',
      ideal: '3+ bed properties or neglected units',
      features: [
        'Everything in standard clean',
        'Carpet deep cleaning',
        'Wall washing and mark removal',
        'Cupboard deep cleaning inside/out',
        'Oven professional cleaning',
        'Garage/storage areas'
      ]
    },
    {
      title: 'Express Clean Service',
      description: 'Quick turnaround for well-maintained properties',
      duration: '2-4 hours',
      ideal: 'Recently vacated clean properties',
      features: [
        'General cleaning throughout',
        'Kitchen and bathroom focus',
        'Floor cleaning',
        'Window cleaning',
        'Touch-up cleaning',
        'Final inspection ready'
      ]
    }
  ]

  const testimonials = [
    {
      name: 'Sarah Mitchell',
      company: 'Harrow Property Lettings',
      text: 'MCS Cleaning has been our go-to for end of tenancy cleans for over a year. They consistently deliver excellent results and help us get properties ready quickly.',
      rating: 5
    },
    {
      name: 'David Chen',
      company: 'North London Estates',
      text: 'The reliability and quality of MCS Cleaning means we never worry about property handovers. Their deposit guarantee gives our tenants confidence too.',
      rating: 5
    }
  ]

  const serviceAreas = [
    'Harrow', 'Watford', 'Rickmansworth', 'Northwood', 
    'Pinner', 'Wembley', 'Kenton', 'Stanmore', 
    'Edgware', 'Hatch End', 'Rayners Lane', 'Harrow Weald'
  ]

  const partnershipPerks = [
    'Dedicated account manager',
    'Priority booking system',
    'Volume discount pricing',
    'Monthly invoicing available',
    'Photo documentation service',
    '24/7 emergency response'
  ]

  return (
    <div className="min-h-screen">
      <LocalBusinessSchema service="Estate Agent End of Tenancy Cleaning" />
      <Navigation />
      <WhatsAppButton />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 text-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <Building2 className="h-16 w-16 text-gold-500" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Trusted by Estate Agents
                <span className="text-gold-500 block">& Property Managers</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-200">
                Professional end of tenancy cleaning services across North West London. 
                Fast turnaround, guaranteed standards, competitive rates for property professionals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="bg-gold-500 hover:bg-gold-600 text-navy-900">
                  <Link href="/quote">Get Partnership Quote</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-navy-900">
                  <Link href="tel:+447385813282">Call: 07385 813282</Link>
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-gray-300">
                <span className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4 text-gold-500" />
                  Same Day Service
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4 text-gold-500" />
                  Volume Discounts
                </span>
                <span className="flex items-center gap-1">
                  <CheckCircle className="h-4 w-4 text-gold-500" />
                  Deposit Guarantee
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Partnership Benefits */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Why Property Professionals Choose MCS
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We understand the unique needs of estate agents and property managers. 
                Our services are designed to help you manage properties efficiently and profitably.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {partnershipBenefits.map((benefit, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow bg-white">
                  <CardContent className="p-6">
                    <benefit.icon className="h-12 w-12 text-gold-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-navy-900 mb-2">{benefit.title}</h3>
                    <p className="text-gray-600 mb-3">{benefit.description}</p>
                    <div className="bg-gold-50 rounded-lg p-2">
                      <span className="text-sm font-semibold text-gold-700">{benefit.stats}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Cleaning Packages */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                End of Tenancy Cleaning Packages
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Flexible cleaning packages designed to meet different property conditions and budgets. 
                All packages include our deposit-back guarantee.
              </p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
              {cleaningServices.map((service, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow relative">
                  {index === 1 && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-gold-500 text-navy-900 px-4 py-1 rounded-full text-sm font-bold">
                        Most Popular
                      </span>
                    </div>
                  )}
                  <CardHeader className="text-center">
                    <CardTitle className="text-navy-900 text-2xl mb-2">
                      {service.title}
                    </CardTitle>
                    <p className="text-gray-600">{service.description}</p>
                    <div className="mt-4 space-y-2">
                      <div className="bg-navy-50 rounded-lg p-3">
                        <div className="flex items-center justify-center gap-2 text-navy-700">
                          <Clock className="h-4 w-4" />
                          <span className="font-semibold">{service.duration}</span>
                        </div>
                      </div>
                      <p className="text-sm text-gray-500">{service.ideal}</p>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <Button asChild className="w-full mt-6 bg-navy-900 hover:bg-navy-800 text-white">
                      <Link href="/quote">Get Quote for This Package</Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Partnership Program */}
        <section className="bg-gold-50 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
                  Join Our Property Partnership Program
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  Streamline your property management with our dedicated partnership program. 
                  Enjoy exclusive benefits, priority service, and competitive rates.
                </p>
                <div className="space-y-3">
                  {partnershipPerks.map((perk, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-gold-500 flex-shrink-0" />
                      <span className="text-navy-800 font-medium">{perk}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="bg-navy-900 hover:bg-navy-800 text-white">
                    <Link href="/quote">
                      <Users className="h-5 w-5 mr-2" />
                      Join Partnership Program
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href="tel:+447385813282">
                      Discuss Your Needs
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="bg-white p-8 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold text-navy-900 mb-6">Quick Stats</h3>
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gold-500 mb-2">40+</div>
                    <div className="text-sm text-gray-600">Five-Star Reviews</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gold-500 mb-2">98%</div>
                    <div className="text-sm text-gray-600">Deposit Recovery</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gold-500 mb-2">24hr</div>
                    <div className="text-sm text-gray-600">Fastest Turnaround</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-gold-500 mb-2">£6M</div>
                    <div className="text-sm text-gray-600">Public Liability</div>
                  </div>
                </div>

                <div className="mt-8 p-4 bg-navy-50 rounded-lg">
                  <h4 className="font-semibold text-navy-900 mb-2">Service Coverage</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    {serviceAreas.slice(0, 8).map((area, index) => (
                      <div key={index} className="flex items-center gap-1">
                        <CheckCircle className="h-3 w-3 text-gold-500" />
                        <span className="text-navy-700">{area}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                What Property Professionals Say
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-gold-500 text-gold-500" />
                      ))}
                    </div>
                    <p className="text-gray-600 mb-4 italic">"{testimonial.text}"</p>
                    <div>
                      <div className="font-semibold text-navy-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-500">{testimonial.company}</div>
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
              Ready to Partner with MCS Cleaning?
            </h2>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Join the growing number of estate agents and property managers who trust MCS 
              for reliable, professional end of tenancy cleaning services.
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
                  <Target className="h-5 w-5 mr-2" />
                  Get Partnership Quote
                </Link>
              </Button>
            </div>
            <div className="mt-6 text-gray-300">
              <p>Available 7 days a week • Same day service • Volume discounts available</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
