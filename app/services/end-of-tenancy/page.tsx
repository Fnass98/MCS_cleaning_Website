
import React from 'react'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import LocalBusinessSchema from '@/components/local-business-schema'
import { 
  Home, 
  CheckCircle, 
  Clock,
  Phone,
  Shield,
  Star,
  Award,
  Building2,
  Users
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

export const metadata = {
  title: 'End of Tenancy Cleaning Services - Deposit Back Guarantee | MCS Cleaning',
  description: 'Professional end of tenancy cleaning services across North West London. Get your deposit back with our comprehensive move-out cleaning. Fully insured. Call 07385 813282.',
  keywords: 'end of tenancy cleaning, move out cleaning, deposit back cleaning, end of lease cleaning, tenancy cleaning North West London, Harrow tenancy cleaning'
}

export default function EndOfTenancyCleaningPage() {
  const tenancyServices = [
    {
      title: 'Full Property Deep Clean',
      description: 'Comprehensive deep cleaning of the entire property to meet landlord and letting agent standards.',
      features: [
        'All rooms thoroughly cleaned',
        'Kitchen appliances deep cleaned',
        'Bathroom sanitization',
        'Floor deep cleaning and mopping',
        'Window cleaning (interior)',
        'Light fixtures and fittings'
      ]
    },
    {
      title: 'Kitchen Deep Clean',
      description: 'Intensive kitchen cleaning including all appliances, surfaces, and storage areas.',
      features: [
        'Oven deep cleaning',
        'Refrigerator cleaning inside/out',
        'Hob and extractor fan',
        'Cupboard cleaning inside/out',
        'Sink and tiles scrubbing',
        'Floor degreasing'
      ]
    },
    {
      title: 'Bathroom Sanitization',
      description: 'Complete bathroom cleaning and sanitization to the highest standards.',
      features: [
        'Toilet deep cleaning',
        'Bath and shower descaling',
        'Tile and grout cleaning',
        'Mirror and fixture polishing',
        'Floor disinfection',
        'Ventilation cleaning'
      ]
    },
    {
      title: 'Living Areas & Bedrooms',
      description: 'Thorough cleaning of all living spaces, bedrooms, and common areas.',
      features: [
        'Carpet vacuuming and spot cleaning',
        'Skirting board wiping',
        'Door frame cleaning',
        'Switch and socket cleaning',
        'Radiator cleaning',
        'Cobweb removal'
      ]
    }
  ]

  const benefits = [
    {
      icon: Shield,
      title: 'Deposit Back Guarantee',
      description: 'We guarantee our cleaning meets landlord standards or we\'ll return to re-clean.'
    },
    {
      icon: Clock,
      title: 'Fast Turnaround',
      description: 'Same day and next day service available for urgent move-out cleaning.'
    },
    {
      icon: Award,
      title: 'Professional Standards',
      description: 'Our cleaning meets and exceeds inventory and letting agent requirements.'
    },
    {
      icon: Star,
      title: 'Experienced Team',
      description: 'Specialist end of tenancy cleaners with years of experience.'
    }
  ]

  const serviceAreas = [
    'Harrow', 'Watford', 'Rickmansworth', 'Northwood', 
    'Pinner', 'Wembley', 'Kenton', 'Stanmore', 
    'Edgware', 'Hatch End', 'Rayners Lane', 'Harrow Weald'
  ]

  return (
    <div className="min-h-screen">
      <LocalBusinessSchema service="End of Tenancy Cleaning" />
      <Navigation />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 text-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <Home className="h-16 w-16 text-gold-500" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                End of Tenancy Cleaning
                <span className="text-gold-500 block">Get Your Deposit Back</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-200">
                Professional end of tenancy cleaning services across North West London. 
                Guaranteed to meet landlord and letting agent standards.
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

        {/* Guarantee Section */}
        <section className="py-16 md:py-24 bg-gold-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <div className="flex justify-center mb-6">
                <Shield className="h-12 w-12 text-gold-500" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Deposit Back Guarantee
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We're so confident in our end of tenancy cleaning that we guarantee your deposit back. 
                If your landlord or letting agent isn't satisfied, we'll return to re-clean at no extra cost.
              </p>
            </div>
          </div>
        </section>

        {/* Tenancy Services */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Our End of Tenancy Cleaning Service
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Comprehensive cleaning service covering every aspect of your property to ensure 
                you get your full deposit back from your landlord or letting agent.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {tenancyServices.map((service, index) => (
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
                Why Choose Our End of Tenancy Cleaning?
              </h2>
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
                  Trusted End of Tenancy Specialists
                </h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-navy-900 mb-1">Landlord Approved</h3>
                      <p className="text-gray-600">Our cleaning standards are approved by landlords and letting agents.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-navy-900 mb-1">Fully Insured</h3>
                      <p className="text-gray-600">£6 million public liability insurance for complete protection.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-navy-900 mb-1">Professional Equipment</h3>
                      <p className="text-gray-600">Industrial-grade cleaning equipment and eco-friendly products.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-navy-900 mb-1">Flexible Scheduling</h3>
                      <p className="text-gray-600">Same day and weekend appointments available.</p>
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
                    <span className="font-semibold text-navy-900">Quick Response</span>
                  </div>
                  <p className="text-navy-700 text-sm">
                    Same day and next day end of tenancy cleaning available for urgent moves.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Estate Agents Call-out */}
        <section className="bg-gold-50 py-16">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-gold-500">
                <div className="flex items-center justify-center mb-4">
                  <Building2 className="h-12 w-12 text-gold-500" />
                </div>
                <h3 className="text-2xl font-bold text-navy-900 mb-4">
                  Are You an Estate Agent or Property Manager?
                </h3>
                <p className="text-gray-600 mb-6">
                  We offer special partnership programs for property professionals including volume discounts, 
                  priority booking, and dedicated account management. Fast turnaround guaranteed.
                </p>
                <Button asChild className="bg-navy-900 hover:bg-navy-800 text-white">
                  <Link href="/estate-agents">
                    <Users className="h-5 w-5 mr-2" />
                    View Partnership Program & Rates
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
              Get Your Deposit Back Today
            </h2>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Don't risk losing your deposit. Book our professional end of tenancy cleaning service now.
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
