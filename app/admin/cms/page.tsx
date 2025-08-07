
'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'

interface ContentData {
  company: {
    name: string
    tagline: string
    phone: string
    email: string
    address: string
  }
  hero: {
    title: string
    subtitle: string
    description: string
  }
  about: {
    title: string
    description: string
    experience: string
  }
  services: {
    title: string
    subtitle: string
    items: Array<{
      name: string
      description: string
      features: string[]
    }>
  }
  contact: {
    title: string
    subtitle: string
    address: string
    phone: string
    email: string
    hours: string
  }
  seo: {
    title: string
    description: string
    keywords: string
  }
}

export default function CMSAdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [password, setPassword] = useState('')
  const [content, setContent] = useState<ContentData | null>(null)
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<keyof ContentData>('company')

  useEffect(() => {
    // Check if already authenticated
    const authToken = localStorage.getItem('cms_auth_token')
    if (authToken === 'cms_authenticated') {
      setIsAuthenticated(true)
      loadContent()
    }
  }, [])

  const handleLogin = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/cms/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      })
      
      if (response.ok) {
        localStorage.setItem('cms_auth_token', 'cms_authenticated')
        setIsAuthenticated(true)
        loadContent()
        toast.success('Successfully logged in!')
      } else {
        toast.error('Invalid password')
      }
    } catch (error) {
      toast.error('Login failed')
    }
    setLoading(false)
  }

  const loadContent = async () => {
    try {
      const response = await fetch('/api/cms/content')
      if (response.ok) {
        const data = await response.json()
        setContent(data)
      }
    } catch (error) {
      toast.error('Failed to load content')
    }
  }

  const saveContent = async () => {
    if (!content) return
    setLoading(true)
    try {
      const response = await fetch('/api/cms/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content)
      })
      
      if (response.ok) {
        toast.success('Content saved successfully!')
      } else {
        toast.error('Failed to save content')
      }
    } catch (error) {
      toast.error('Failed to save content')
    }
    setLoading(false)
  }

  const updateContent = (section: keyof ContentData, key: string, value: any) => {
    if (!content) return
    setContent({
      ...content,
      [section]: {
        ...content[section],
        [key]: value
      }
    })
  }

  const handleLogout = () => {
    localStorage.removeItem('cms_auth_token')
    setIsAuthenticated(false)
    setPassword('')
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center">MCS Cleaning CMS</CardTitle>
            <p className="text-center text-gray-600">Enter password to access content management</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter CMS password"
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
              />
            </div>
            <Button onClick={handleLogin} disabled={loading} className="w-full">
              {loading ? 'Logging in...' : 'Login'}
            </Button>
            <div className="text-center text-sm text-gray-500 mt-4">
              <p>Default password: <strong>mcscms2024</strong></p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!content) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading content...</p>
        </div>
      </div>
    )
  }

  const tabs = [
    { id: 'company', label: 'Company Info' },
    { id: 'hero', label: 'Homepage Hero' },
    { id: 'about', label: 'About Section' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact Info' },
    { id: 'seo', label: 'SEO Settings' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">MCS Cleaning CMS</h1>
            <div className="flex items-center space-x-4">
              <Button onClick={saveContent} disabled={loading}>
                {loading ? 'Saving...' : 'Save Changes'}
              </Button>
              <Button onClick={handleLogout} variant="outline">
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex space-x-6">
          {/* Sidebar */}
          <div className="w-64 space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as keyof ContentData)}
                className={`w-full text-left px-4 py-2 rounded-md transition-colors ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1">
            <Card>
              <CardHeader>
                <CardTitle>{tabs.find(t => t.id === activeTab)?.label}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {activeTab === 'company' && (
                  <>
                    <div className="space-y-2">
                      <Label>Company Name</Label>
                      <Input
                        value={content.company.name}
                        onChange={(e) => updateContent('company', 'name', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Tagline</Label>
                      <Input
                        value={content.company.tagline}
                        onChange={(e) => updateContent('company', 'tagline', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Phone Number</Label>
                      <Input
                        value={content.company.phone}
                        onChange={(e) => updateContent('company', 'phone', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Email Address</Label>
                      <Input
                        value={content.company.email}
                        onChange={(e) => updateContent('company', 'email', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Address</Label>
                      <Textarea
                        value={content.company.address}
                        onChange={(e) => updateContent('company', 'address', e.target.value)}
                      />
                    </div>
                  </>
                )}

                {activeTab === 'hero' && (
                  <>
                    <div className="space-y-2">
                      <Label>Hero Title</Label>
                      <Input
                        value={content.hero.title}
                        onChange={(e) => updateContent('hero', 'title', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Hero Subtitle</Label>
                      <Input
                        value={content.hero.subtitle}
                        onChange={(e) => updateContent('hero', 'subtitle', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Hero Description</Label>
                      <Textarea
                        value={content.hero.description}
                        onChange={(e) => updateContent('hero', 'description', e.target.value)}
                        rows={4}
                      />
                    </div>
                  </>
                )}

                {activeTab === 'about' && (
                  <>
                    <div className="space-y-2">
                      <Label>About Title</Label>
                      <Input
                        value={content.about.title}
                        onChange={(e) => updateContent('about', 'title', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>About Description</Label>
                      <Textarea
                        value={content.about.description}
                        onChange={(e) => updateContent('about', 'description', e.target.value)}
                        rows={6}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Years of Experience</Label>
                      <Input
                        value={content.about.experience}
                        onChange={(e) => updateContent('about', 'experience', e.target.value)}
                      />
                    </div>
                  </>
                )}

                {activeTab === 'contact' && (
                  <>
                    <div className="space-y-2">
                      <Label>Contact Title</Label>
                      <Input
                        value={content.contact.title}
                        onChange={(e) => updateContent('contact', 'title', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Contact Subtitle</Label>
                      <Input
                        value={content.contact.subtitle}
                        onChange={(e) => updateContent('contact', 'subtitle', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Business Hours</Label>
                      <Input
                        value={content.contact.hours}
                        onChange={(e) => updateContent('contact', 'hours', e.target.value)}
                      />
                    </div>
                  </>
                )}

                {activeTab === 'seo' && (
                  <>
                    <div className="space-y-2">
                      <Label>SEO Title</Label>
                      <Input
                        value={content.seo.title}
                        onChange={(e) => updateContent('seo', 'title', e.target.value)}
                      />
                      <p className="text-sm text-gray-500">Recommended: 50-60 characters</p>
                    </div>
                    <div className="space-y-2">
                      <Label>Meta Description</Label>
                      <Textarea
                        value={content.seo.description}
                        onChange={(e) => updateContent('seo', 'description', e.target.value)}
                        rows={3}
                      />
                      <p className="text-sm text-gray-500">Recommended: 150-160 characters</p>
                    </div>
                    <div className="space-y-2">
                      <Label>Keywords</Label>
                      <Input
                        value={content.seo.keywords}
                        onChange={(e) => updateContent('seo', 'keywords', e.target.value)}
                      />
                      <p className="text-sm text-gray-500">Separate keywords with commas</p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
