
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
import { CheckCircle, Calculator, Phone, ArrowRight } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

export default function QuotePage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: '',
    propertyType: '',
    frequency: '',
    bedrooms: '',
    bathrooms: '',
    squareFootage: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [estimatedPrice, setEstimatedPrice] = useState<number | null>(null)
  
  const { toast } = useToast()

  const serviceTypes = [
    { value: 'office-cleaning', label: 'Office Cleaning' },
    { value: 'healthcare', label: 'Healthcare Facilities' },
    { value: 'end-of-tenancy', label: 'End of Tenancy Cleaning' },
    { value: 'carpet-cleaning', label: 'Carpet Cleaning' },
    { value: 'serviced-accommodation', label: 'Serviced Accommodation' },
    { value: 'communal-areas', label: 'Communal Areas' },
    { value: 'deep-cleaning', label: 'Deep Cleaning' },
    { value: 'post-construction', label: 'Post-Construction Cleaning' },
    { value: 'other', label: 'Other (Please specify)' }
  ]

  const propertyTypes = [
    { value: '1-bed', label: '1 Bedroom Property' },
    { value: '2-bed', label: '2 Bedroom Property' },
    { value: '3-bed', label: '3 Bedroom Property' },
    { value: '4-bed', label: '4+ Bedroom Property' },
    { value: 'office-small', label: 'Small Office (up to 10 desks)' },
    { value: 'office-medium', label: 'Medium Office (10-25 desks)' },
    { value: 'office-large', label: 'Large Office (25+ desks)' },
    { value: 'retail', label: 'Retail/Shop Space' },
    { value: 'healthcare', label: 'Healthcare Facility' },
    { value: 'other', label: 'Other' }
  ]

  const frequencies = [
    { value: 'one-time', label: 'One-time service' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'bi-weekly', label: 'Bi-weekly (Every 2 weeks)' },
    { value: 'monthly', label: 'Monthly' },
    { value: 'quarterly', label: 'Quarterly' }
  ]

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const generateRandomQuote = () => {
    // Placeholder quote generator with randomized pricing
    const baseRates = {
      'office-cleaning': { min: 15, max: 25, unit: 'per hour' },
      'healthcare': { min: 25, max: 35, unit: 'per hour' },
      'end-of-tenancy': { min: 150, max: 400, unit: 'per clean' },
      'carpet-cleaning': { min: 3, max: 8, unit: 'per sqm' },
      'serviced-accommodation': { min: 80, max: 150, unit: 'per clean' },
      'communal-areas': { min: 200, max: 500, unit: 'per month' },
      'deep-cleaning': { min: 200, max: 600, unit: 'per clean' },
      'post-construction': { min: 300, max: 800, unit: 'per clean' },
      'other': { min: 100, max: 300, unit: 'estimate' }
    }

    const serviceKey = formData?.serviceType as keyof typeof baseRates
    const rates = baseRates?.[serviceKey]
    
    if (rates) {
      const randomPrice = Math.floor(Math.random() * (rates?.max - rates?.min + 1)) + rates?.min
      setEstimatedPrice(randomPrice)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      // Generate random quote
      generateRandomQuote()

      // Simulate API call to save quote request
      const response = await fetch('/api/quote-request', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          estimatedPrice: estimatedPrice
        }),
      })

      if (response?.ok) {
        toast({
          title: "Quote Request Submitted!",
          description: "We'll contact you within 24 hours with a detailed quote.",
        })
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          phone: '',
          serviceType: '',
          propertyType: '',
          frequency: '',
          bedrooms: '',
          bathrooms: '',
          squareFootage: '',
          message: ''
        })
      } else {
        throw new Error('Failed to submit quote request')
      }

    } catch (error) {
      toast({
        title: "Error",
        description: "There was a problem submitting your quote request. Please try again.",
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
              Get Your Free <span className="text-brand-navy">Cleaning Quote</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Complete the form below for a personalized quote. We'll respond within 24 hours 
              with a detailed estimate tailored to your specific needs.
            </p>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              'Free, no-obligation quotes',
              'Same-day response guaranteed',
              'Transparent, detailed pricing'
            ]?.map((benefit, index) => (
              <div key={index} className="flex items-center justify-center space-x-2 bg-white rounded-lg py-4 px-6 shadow-md">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="font-medium text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-lg border-0">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Calculator className="w-6 h-6 text-brand-navy" />
                    <span>Quote Request Form</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Personal Information */}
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

                    {/* Service Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="serviceType">Service Type *</Label>
                        <Select value={formData?.serviceType || ''} onValueChange={(value) => handleInputChange('serviceType', value)}>
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select service type" />
                          </SelectTrigger>
                          <SelectContent>
                            {serviceTypes?.map((service) => (
                              <SelectItem key={service?.value} value={service?.value}>
                                {service?.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="propertyType">Property Type</Label>
                        <Select value={formData?.propertyType || ''} onValueChange={(value) => handleInputChange('propertyType', value)}>
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select property type" />
                          </SelectTrigger>
                          <SelectContent>
                            {propertyTypes?.map((property) => (
                              <SelectItem key={property?.value} value={property?.value}>
                                {property?.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="frequency">Frequency</Label>
                        <Select value={formData?.frequency || ''} onValueChange={(value) => handleInputChange('frequency', value)}>
                          <SelectTrigger className="mt-1">
                            <SelectValue placeholder="Select frequency" />
                          </SelectTrigger>
                          <SelectContent>
                            {frequencies?.map((freq) => (
                              <SelectItem key={freq?.value} value={freq?.value}>
                                {freq?.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="bedrooms">Bedrooms</Label>
                        <Input
                          id="bedrooms"
                          type="number"
                          value={formData?.bedrooms}
                          onChange={(e) => handleInputChange('bedrooms', e?.target?.value)}
                          className="mt-1"
                          placeholder="Number of bedrooms"
                          min="0"
                        />
                      </div>

                      <div>
                        <Label htmlFor="bathrooms">Bathrooms</Label>
                        <Input
                          id="bathrooms"
                          type="number"
                          value={formData?.bathrooms}
                          onChange={(e) => handleInputChange('bathrooms', e?.target?.value)}
                          className="mt-1"
                          placeholder="Number of bathrooms"
                          min="0"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="squareFootage">Approximate Size (sq ft)</Label>
                      <Input
                        id="squareFootage"
                        value={formData?.squareFootage}
                        onChange={(e) => handleInputChange('squareFootage', e?.target?.value)}
                        className="mt-1"
                        placeholder="e.g., 1500 sq ft"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message">Additional Details</Label>
                      <Textarea
                        id="message"
                        value={formData?.message}
                        onChange={(e) => handleInputChange('message', e?.target?.value)}
                        className="mt-1"
                        rows={4}
                        placeholder="Please provide any additional details about your cleaning requirements..."
                      />
                    </div>

                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full btn-primary flex items-center justify-center space-x-2 py-3 text-lg"
                    >
                      {isSubmitting ? (
                        <span>Submitting...</span>
                      ) : (
                        <>
                          <span>Get My Free Quote</span>
                          <ArrowRight className="w-5 h-5" />
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Estimated Price */}
              {estimatedPrice && (
                <Card className="bg-brand-navy text-white border-0">
                  <CardContent className="p-6 text-center">
                    <h3 className="text-lg font-semibold mb-2">Estimated Price</h3>
                    <div className="text-3xl font-bold mb-2">£{estimatedPrice}</div>
                    <p className="text-blue-100 text-sm">
                      *This is a preliminary estimate. Final quote will be provided after site assessment.
                    </p>
                  </CardContent>
                </Card>
              )}

              {/* Contact Info */}
              <Card className="border shadow-lg">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-4">Need Help?</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-gray-600 mb-2">Prefer to speak directly?</p>
                      <a href="tel:+44" className="flex items-center space-x-2 text-brand-navy font-medium">
                        <Phone className="w-4 h-4" />
                        <span>Call for immediate quote</span>
                      </a>
                    </div>
                    
                    <div className="pt-4 border-t border-gray-200">
                      <p className="text-sm text-gray-600">
                        Our team is available to discuss your specific requirements and provide expert advice.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Why Choose Us */}
              <Card className="border shadow-lg">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-4">Why Choose MCS?</h3>
                  <div className="space-y-3">
                    {[
                      'Fully insured & bonded',
                      'VAT registered business',
                      '40+ five-star reviews',
                      'Same-day response',
                      'Transparent pricing'
                    ]?.map((item, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                        <span className="text-sm text-gray-600">{item}</span>
                      </div>
                    ))}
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
