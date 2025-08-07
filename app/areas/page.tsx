
import React from 'react'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import { MapPin, Phone, Mail, Star, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

export const metadata = {
  title: 'Service Areas - Commercial Cleaning Across North West London | MCS Cleaning',
  description: 'Professional commercial cleaning services across Harrow, Watford, Rickmansworth, Northwood and all North West London areas. Fully insured and CQC compliant.',
  keywords: 'commercial cleaning North West London, office cleaning Harrow, professional cleaners Watford, cleaning services Rickmansworth'
}

export default function ServiceAreasPage() {
  const serviceAreas = [
    {
      name: 'Harrow',
      slug: 'harrow',
      population: '250,000+',
      businesses: '500+',
      description: 'Comprehensive commercial cleaning services throughout Harrow, serving offices, healthcare facilities, and commercial properties.',
      keyAreas: ['Harrow on the Hill', 'West Harrow', 'North Harrow', 'South Harrow']
    },
    {
      name: 'Watford',
      slug: 'watford',
      population: '96,000+',
      businesses: '300+',
      description: 'Professional cleaning services in Watford, specializing in office cleaning, medical facilities, and commercial properties.',
      keyAreas: ['Watford Town Centre', 'Nascot Wood', 'Cassiobury', 'West Watford']
    },
    {
      name: 'Rickmansworth',
      slug: 'rickmansworth',
      population: '45,000+',
      businesses: '200+',
      description: 'Quality commercial cleaning services in Rickmansworth, covering offices, healthcare, and business premises.',
      keyAreas: ['Rickmansworth Town', 'Chorleywood', 'Mill End', 'Croxley Green']
    },
    {
      name: 'Northwood',
      slug: 'northwood',
      population: '30,000+',
      businesses: '150+',
      description: 'Reliable commercial cleaning services in Northwood, including office cleaning and medical facility cleaning.',
      keyAreas: ['Northwood Hills', 'Northwood Central', 'Eastbury', 'Mount Vernon']
    },
    {
      name: 'Pinner',
      slug: 'pinner',
      population: '38,000+',
      businesses: '180+',
      description: 'Professional cleaning services in Pinner, specializing in commercial and healthcare facility cleaning.',
      keyAreas: ['Pinner Green', 'Hatch End', 'Headstone', 'Pinner Village']
    },
    {
      name: 'Wembley',
      slug: 'wembley',
      population: '102,000+',
      businesses: '400+',
      description: 'Commercial cleaning services in Wembley, serving offices, medical facilities, and business premises.',
      keyAreas: ['Wembley Central', 'North Wembley', 'Sudbury', 'Alperton']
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
                <span className="text-gold-500 block">Across North West London</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-200">
                Professional, insured, and CQC compliant cleaning services in your local area
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="bg-gold-500 hover:bg-gold-600 text-navy-900">
                  <Link href="/quote">Get Free Quote</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-navy-900">
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Service Areas Grid */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Our Service Areas
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                We provide professional commercial cleaning services across North West London, 
                with local expertise and understanding of each community's needs.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {serviceAreas.map((area) => (
                <Card key={area.slug} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-navy-900">
                      <MapPin className="h-5 w-5 text-gold-500" />
                      {area.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">{area.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                      <div>
                        <strong className="text-navy-900">Population:</strong>
                        <br />{area.population}
                      </div>
                      <div>
                        <strong className="text-navy-900">Businesses:</strong>
                        <br />{area.businesses}
                      </div>
                    </div>

                    <div className="mb-4">
                      <strong className="text-navy-900 text-sm">Key Areas:</strong>
                      <ul className="text-sm text-gray-600 mt-1">
                        {area.keyAreas.map((keyArea, index) => (
                          <li key={index} className="flex items-center gap-1">
                            <span className="w-1 h-1 bg-gold-500 rounded-full"></span>
                            {keyArea}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Button asChild className="w-full bg-navy-900 hover:bg-navy-800">
                      <Link href={`/areas/${area.slug}`}>
                        View {area.name} Services <ArrowRight className="h-4 w-4 ml-2" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Don't See Your Area Listed?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              We serve the entire North West London region. Contact us to discuss 
              your commercial cleaning needs in your specific location.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-gold-500 hover:bg-gold-600 text-navy-900">
                <Link href="tel:+447385813282">
                  <Phone className="h-5 w-5 mr-2" />
                  Call: 07385 813282
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/contact">
                  <Mail className="h-5 w-5 mr-2" />
                  Email Us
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
