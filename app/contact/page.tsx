
'use client'

import React, { useState } from 'react'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle,
  Star,
  Shield
} from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const { toast } = useToast()

  const subjects = [
    { value: 'general-inquiry', label: 'General Inquiry' },
    { value: 'quote-request', label: 'Quote Request' },
    { value: 'schedule-service', label: 'Schedule Service' },
    { value: 'billing-question', label: 'Billing Question' },
    { value: 'complaint', label: 'Complaint/Issue' },
    { value: 'compliment', label: 'Compliment/Feedback' },
    { value: 'other', label: 'Other' }
  ]

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response?.ok) {
        toast({
          title: "Message Sent!",
          description: "Thank you for contacting us. We'll respond within 24 hours.",
        })
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        })
      } else {
        throw new Error('Failed to send message')
      }

    } catch (error) {
      toast({
        title: "Error",
        description: "There was a problem sending your message. Please try again.",
        variant: "destructive"
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Get in <span className="text-brand-navy">Touch</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ready to experience professional cleaning services? Contact us today for a free quote 
              or to discuss your specific cleaning requirements.
            </p>
          </div>

          {/* Quick Contact Options */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="card-hover text-center shadow-lg border-0">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-brand-navy rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Call Us</h3>
                <p className="text-gray-600 text-sm mb-3">Speak directly with our team</p>
                <a href="tel:+44" className="text-brand-navy font-medium hover:underline">
                  Click to Call
                </a>
              </CardContent>
            </Card>

            <Card className="card-hover text-center shadow-lg border-0">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-brand-navy rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Email Us</h3>
                <p className="text-gray-600 text-sm mb-3">Send us a detailed message</p>
                <a href="mailto:info@mcscleaningfacilities.co.uk" className="text-brand-navy font-medium hover:underline">
                  Send Email
                </a>
              </CardContent>
            </Card>

            <Card className="card-hover text-center shadow-lg border-0">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-brand-navy rounded-lg flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Service Area</h3>
                <p className="text-gray-600 text-sm mb-3">North West London & surrounding areas</p>
                <span className="text-brand-navy font-medium">Including Watford, Harrow, Brent</span>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Send className="w-6 h-6 text-brand-navy" />
                    <span>Send us a Message</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          value={formData?.name}
                          onChange={(e) => handleInputChange('name', e?.target?.value)}
                          required
                          className="mt-1"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData?.email}
                          onChange={(e) => handleInputChange('email', e?.target?.value)}
                          required
                          className="mt-1"
                          placeholder="your.email@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData?.phone}
                          onChange={(e) => handleInputChange('phone', e?.target?.value)}
                          className="mt-1"
                          placeholder="Your phone number"
                        />
                      </div>
                      <div>
                        <Label htmlFor="subject">Subject</Label>
                        <Select value={formData?.subject || ''} onValueChange={(value) => handleInputChange('subject', value)}>
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select subject" />
                          </SelectTrigger>
                          <SelectContent>
                            {subjects?.map((subject) => (
                              <SelectItem key={subject?.value} value={subject?.value}>
                                {subject?.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        value={formData?.message}
                        onChange={(e) => handleInputChange('message', e?.target?.value)}
                        required
                        className="mt-1"
                        rows={6}
                        placeholder="Please tell us about your cleaning requirements, property details, preferred schedule, or any questions you have..."
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-primary flex items-center justify-center space-x-2 py-3 text-lg"
                    >
                      {isSubmitting ? (
                        <span>Sending...</span>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          <span>Send Message</span>
                        </>
                      )}
                    </Button>

                    <p className="text-xs text-gray-500 text-center">
                      By submitting this form, you agree to our privacy policy. We'll only use your information to respond to your inquiry.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              {/* Business Hours */}
              <Card className="shadow-lg border-0">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Clock className="w-6 h-6 text-brand-navy" />
                    <h3 className="text-lg font-semibold text-gray-900">Business Hours</h3>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Monday - Friday:</span>
                      <span className="font-medium">8:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Saturday:</span>
                      <span className="font-medium">9:00 AM - 4:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Sunday:</span>
                      <span className="font-medium">Emergency calls only</span>
                    </div>
                    <div className="pt-2 border-t border-gray-200 mt-3">
                      <p className="text-xs text-gray-500">
                        Emergency cleaning services available 24/7 for urgent situations.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Response Promise */}
              <Card className="shadow-lg border-0 bg-brand-navy text-white">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <CheckCircle className="w-6 h-6 text-green-400" />
                    <h3 className="text-lg font-semibold">Our Response Promise</h3>
                  </div>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span>Same-day response to all inquiries</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span>Free, no-obligation quotes</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span>Site visits within 48 hours</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span>Flexible scheduling options</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Trust Indicators */}
              <Card className="shadow-lg border-0">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Shield className="w-6 h-6 text-brand-navy" />
                    <h3 className="text-lg font-semibold text-gray-900">Why Choose MCS?</h3>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-brand-navy mb-1">40+</div>
                      <div className="text-xs text-gray-600">5-Star Reviews</div>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-brand-navy mb-1">10+</div>
                      <div className="text-xs text-gray-600">Years Experience</div>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="text-xl font-bold text-brand-navy mb-1">£2M</div>
                      <div className="text-xs text-gray-600">Insurance Cover</div>
                    </div>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <div className="text-xl font-bold text-brand-navy mb-1">VAT</div>
                      <div className="text-xs text-gray-600">Registered</div>
                    </div>
                  </div>
                  
                  <div className="mt-4 p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center justify-center space-x-2">
                      <div className="flex items-center">
                        {[1, 2, 3, 4, 5]?.map((star) => (
                          <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <span className="text-sm font-medium text-gray-700">Trusted by 500+ clients</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Service Areas */}
              <Card className="shadow-lg border-0">
                <CardContent className="p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <MapPin className="w-6 h-6 text-brand-navy" />
                    <h3 className="text-lg font-semibold text-gray-900">Service Areas</h3>
                  </div>
                  <div className="text-sm text-gray-600 space-y-2">
                    <p><strong>Primary Areas:</strong></p>
                    <p>North West London, Watford, Harrow, Brent, Camden, Barnet</p>
                    <p><strong>Extended Coverage:</strong></p>
                    <p>All surrounding areas within M25. Contact us to confirm availability in your area.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
