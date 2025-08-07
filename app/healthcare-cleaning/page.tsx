
import React from 'react'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import LocalBusinessSchema from '@/components/local-business-schema'
import WhatsAppButton from '@/components/whatsapp-button'
import { 
  Stethoscope, 
  Shield, 
  CheckCircle, 
  Award,
  Clock,
  Phone,
  Heart,
  Users,
  Building,
  Star,
  BookOpen,
  AlertTriangle
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'

export const metadata = {
  title: 'CQC Compliant Healthcare Cleaning Services | MCS Cleaning North West London',
  description: 'Professional CQC compliant healthcare cleaning services. Trained by certified CQC inspector. GP surgeries, dental practices, care homes. Call 07385 813282.',
  keywords: 'CQC compliant cleaning, healthcare cleaning, medical facility cleaning, GP surgery cleaning, dental practice cleaning, care home cleaning, CQC inspector trained, healthcare standards'
}

export default function HealthcareCleaningPage() {
  const healthcareFacilities = [
    {
      title: 'GP Surgeries & Medical Centres',
      description: 'Comprehensive cleaning for general practice surgeries and multi-purpose medical centres.',
      icon: Stethoscope,
      features: [
        'Consultation room deep cleaning',
        'Waiting area sanitization',
        'Medical equipment surface cleaning',
        'Reception area maintenance',
        'Treatment room sterilization',
        'Waste management protocols'
      ],
      compliance: 'Full CQC compliance including infection control protocols'
    },
    {
      title: 'Dental Practices',
      description: 'Specialized cleaning for dental practices meeting strict hygiene requirements.',
      icon: Heart,
      features: [
        'Surgery room sterilization',
        'Dental unit cleaning',
        'X-ray room maintenance',
        'Sterilization room cleaning',
        'Patient area sanitization',
        'Air filtration system care'
      ],
      compliance: 'HTM 01-05 compliant decontamination standards'
    },
    {
      title: 'Care Homes & Assisted Living',
      description: 'Compassionate cleaning services for residential care facilities.',
      icon: Users,
      features: [
        'Resident room cleaning',
        'Common area sanitization',
        'Kitchen deep cleaning',
        'Bathroom hygiene maintenance',
        'Dining area cleaning',
        'Infection control measures'
      ],
      compliance: 'CQC fundamental standards compliance'
    },
    {
      title: 'Specialist Healthcare Units',
      description: 'Advanced cleaning for specialist medical and diagnostic facilities.',
      icon: Building,
      features: [
        'Laboratory sanitization',
        'Imaging department cleaning',
        'Outpatient clinic maintenance',
        'Therapy room cleaning',
        'Administrative area cleaning',
        'Emergency response protocols'
      ],
      compliance: 'Bespoke protocols for specialist requirements'
    }
  ]

  const cqcFundamentals = [
    {
      title: 'Safe',
      description: 'People are protected from abuse and avoidable harm',
      icon: Shield,
      ourApproach: 'Rigorous infection control protocols and safety procedures'
    },
    {
      title: 'Effective',
      description: 'Care, treatment and support achieve good outcomes',
      icon: Award,
      ourApproach: 'Evidence-based cleaning methods and quality assurance'
    },
    {
      title: 'Caring',
      description: 'Staff involve and treat people with compassion',
      icon: Heart,
      ourApproach: 'Respectful service that prioritizes patient comfort and dignity'
    },
    {
      title: 'Responsive',
      description: 'Services are organized to meet people\'s needs',
      icon: Clock,
      ourApproach: 'Flexible scheduling around patient care and clinical activities'
    },
    {
      title: 'Well-led',
      description: 'Leadership, management and governance promote quality',
      icon: Users,
      ourApproach: 'Qualified supervisors and comprehensive training programs'
    }
  ]

  const trainingCertifications = [
    'CQC Inspector-led training program',
    'Infection Prevention and Control (IPC)',
    'Healthcare Associated Infections (HAI) prevention',
    'Medical device surface cleaning protocols',
    'Waste segregation and disposal procedures',
    'Personal Protective Equipment (PPE) protocols',
    'COSHH regulations compliance',
    'Manual handling in healthcare environments'
  ]

  const serviceAreas = [
    'Harrow', 'Watford', 'Rickmansworth', 'Northwood', 
    'Pinner', 'Wembley', 'Kenton', 'Stanmore', 
    'Edgware', 'Hatch End', 'Rayners Lane', 'Harrow Weald'
  ]

  return (
    <div className="min-h-screen">
      <LocalBusinessSchema service="CQC Compliant Healthcare Cleaning" />
      <Navigation />
      <WhatsAppButton />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 text-white py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex justify-center mb-6">
                <Stethoscope className="h-16 w-16 text-gold-500" />
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                CQC Compliant
                <span className="text-gold-500 block">Healthcare Cleaning</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-gray-200">
                Professional healthcare facility cleaning trained by a certified CQC inspector. 
                Meeting the highest standards of cleanliness and infection control across North West London.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="bg-gold-500 hover:bg-gold-600 text-navy-900">
                  <Link href="/quote">Get Free Assessment</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-navy-900">
                  <Link href="tel:+447385813282">Call: 07385 813282</Link>
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-gray-300">
                <span className="flex items-center gap-1">
                  <Award className="h-4 w-4 text-gold-500" />
                  CQC Inspector Trained
                </span>
                <span className="flex items-center gap-1">
                  <Shield className="h-4 w-4 text-gold-500" />
                  £6M Insurance
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4 text-gold-500" />
                  24/7 Emergency Response
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* CQC Inspector Testimonial */}
        <section className="py-16 md:py-24 bg-gold-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <div className="flex justify-center mb-6">
                  <BookOpen className="h-12 w-12 text-gold-500" />
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                  Endorsed by CQC Inspector
                </h2>
                <p className="text-xl text-gray-600">
                  Personal recommendation from certified CQC Inspector Estelle R.
                </p>
              </div>

              <Card className="bg-white shadow-lg border-l-4 border-gold-500">
                <CardContent className="p-8">
                  <div className="flex items-center gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-6 w-6 fill-gold-500 text-gold-500" />
                    ))}
                  </div>
                  <blockquote className="text-lg text-gray-700 leading-relaxed italic mb-6">
                    "Fayaz the Director of My Cleaning Solutions LTD approached me to provide the company with some training on how to effectively and safely clean Healthcare premises to ensure compliance with Healthcare Standards and CQC.
                    <br/><br/>
                    My Cleaning Solutions LTD have recently taken over the cleaning of a GP practice client of mine where I had raised concerns regarding the standards of cleanliness within the practice.
                    <br/><br/>
                    Since My Cleaning Solutions LTD have been doing the cleaning at the practice there has been a marked change in the standards of cleanliness and the attention to detail in all areas.
                    <br/><br/>
                    Both staff and patients at the practice have benefited from the positive changes within the service. There are clear systems and processes in place to demonstrate My Cleaning Solutions LTD accountability for their work and as Director Fayaz has good oversight of this.
                    <br/><br/>
                    <strong>I would be happy to recommend them to any healthcare provider.</strong>"
                  </blockquote>
                  <div className="border-t pt-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-navy-100 rounded-full p-3">
                        <Award className="h-6 w-6 text-navy-600" />
                      </div>
                      <div>
                        <div className="font-bold text-navy-900 text-lg">Estelle R.</div>
                        <div className="text-gold-600 font-semibold">Certified CQC Inspector</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CQC Fundamentals */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                CQC Fundamental Standards Compliance
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our healthcare cleaning services are designed around the five key questions that the CQC asks 
                when inspecting healthcare providers. We ensure your facility meets these fundamental standards.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
              {cqcFundamentals.map((fundamental, index) => (
                <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <fundamental.icon className="h-10 w-10 text-gold-500 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-navy-900 mb-2">{fundamental.title}</h3>
                    <p className="text-sm text-gray-600 mb-4">{fundamental.description}</p>
                    <div className="bg-navy-50 rounded-lg p-3">
                      <p className="text-xs text-navy-700 font-medium">{fundamental.ourApproach}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Healthcare Facilities */}
        <section className="bg-gray-50 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Healthcare Facilities We Serve
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Specialized cleaning protocols tailored to different types of healthcare facilities, 
                each with unique compliance requirements and patient safety considerations.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {healthcareFacilities.map((facility, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow bg-white">
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-4">
                      <facility.icon className="h-8 w-8 text-gold-500" />
                      <CardTitle className="text-navy-900 text-xl">
                        {facility.title}
                      </CardTitle>
                    </div>
                    <p className="text-gray-600">{facility.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 mb-6">
                      {facility.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                    <div className="bg-gold-50 rounded-lg p-3 border-l-4 border-gold-500">
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="h-4 w-4 text-gold-600 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-gold-800 font-medium">{facility.compliance}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Training & Certifications */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-6">
                  CQC Inspector Training Program
                </h2>
                <p className="text-lg text-gray-600 mb-6">
                  Our team has undergone intensive training with a certified CQC inspector to ensure we understand 
                  and comply with all healthcare standards and CQC requirements. This comprehensive training program 
                  covers all aspects of healthcare facility cleaning and infection control.
                </p>
                <div className="bg-navy-50 rounded-lg p-6 mb-6">
                  <h3 className="text-xl font-bold text-navy-900 mb-4">Training Areas Covered:</h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {trainingCertifications.map((cert, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <CheckCircle className="h-4 w-4 text-gold-500 flex-shrink-0 mt-1" />
                        <span className="text-sm text-navy-700">{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="bg-navy-900 hover:bg-navy-800 text-white">
                    <Link href="/quote">
                      <Award className="h-5 w-5 mr-2" />
                      Get CQC Assessment
                    </Link>
                  </Button>
                  <Button asChild variant="outline" size="lg">
                    <Link href="tel:+447385813282">
                      Discuss Requirements
                    </Link>
                  </Button>
                </div>
              </div>

              <div className="space-y-6">
                <Card className="bg-white shadow-lg">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-navy-900 mb-4">Why Choose CQC-Trained Cleaners?</h3>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-navy-900">Compliance Assurance</h4>
                          <p className="text-sm text-gray-600">Training directly from a CQC inspector ensures complete compliance understanding</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-navy-900">Risk Mitigation</h4>
                          <p className="text-sm text-gray-600">Proper protocols reduce infection risks and regulatory issues</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-navy-900">Patient Safety Focus</h4>
                          <p className="text-sm text-gray-600">Training emphasizes patient safety and comfort at all times</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-navy-900">Audit Preparation</h4>
                          <p className="text-sm text-gray-600">Your facility will be ready for CQC inspections</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gold-50 border-gold-200">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-bold text-navy-900 mb-3">Service Coverage</h3>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      {serviceAreas.map((area, index) => (
                        <div key={index} className="flex items-center gap-1">
                          <CheckCircle className="h-3 w-3 text-gold-500" />
                          <span className="text-navy-700">{area}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Emergency Response */}
        <section className="bg-navy-50 py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                24/7 Emergency Healthcare Cleaning
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Healthcare emergencies don't wait for business hours. Our emergency response team is available 
                24/7 for urgent cleaning situations including infection outbreaks, contamination incidents, and post-incident cleaning.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="text-center bg-white">
                <CardContent className="p-6">
                  <Clock className="h-12 w-12 text-gold-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-navy-900 mb-2">Rapid Response</h3>
                  <p className="text-gray-600">Emergency team deployed within 2 hours of contact</p>
                </CardContent>
              </Card>
              <Card className="text-center bg-white">
                <CardContent className="p-6">
                  <Shield className="h-12 w-12 text-gold-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-navy-900 mb-2">Infection Control</h3>
                  <p className="text-gray-600">Specialized protocols for outbreak and contamination situations</p>
                </CardContent>
              </Card>
              <Card className="text-center bg-white">
                <CardContent className="p-6">
                  <Award className="h-12 w-12 text-gold-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-navy-900 mb-2">CQC Compliant</h3>
                  <p className="text-gray-600">All emergency procedures follow CQC guidelines</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="bg-navy-900 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready for CQC-Compliant Healthcare Cleaning?
            </h2>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Get peace of mind with healthcare cleaning services trained and endorsed by a certified CQC inspector. 
              Contact us today for a free compliance assessment.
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
                  <Stethoscope className="h-5 w-5 mr-2" />
                  Get Free CQC Assessment
                </Link>
              </Button>
            </div>
            <div className="mt-6 text-gray-300">
              <p>24/7 Emergency Response • CQC Inspector Trained • £6M Public Liability Insurance</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
