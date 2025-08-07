
import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://mcscleaning.co.uk'

  // Main pages
  const mainPages = [
    '',
    '/about',
    '/services',
    '/contact',
    '/quote',
    '/blog'
  ]

  // Specialized landing pages
  const landingPages = [
    '/estate-agents',
    '/healthcare-cleaning'
  ]

  // Service specific pages
  const servicePages = [
    '/services/office-cleaning',
    '/services/medical-cleaning',
    '/services/end-of-tenancy'
  ]

  // Service area pages
  const serviceAreas = [
    'harrow',
    'watford',
    'rickmansworth',
    'northwood',
    'pinner',
    'wembley',
    'kenton',
    'stanmore',
    'edgware',
    'harefield',
    'northolt',
    'rayners-lane',
    'hatch-end',
    'harrow-weald'
  ]

  // Blog posts
  const blogPosts = [
    'commercial-cleaning-checklist',
    'cqc-compliant-cleaning-healthcare',
    'end-of-tenancy-cleaning-harrow',
    'office-cleaning-productivity',
    'airbnb-cleaning-five-star-reviews',
    'post-construction-cleaning-guide',
    'choosing-commercial-cleaning-company',
    'eco-friendly-cleaning-practices',
    'medical-facility-cleaning-standards',
    'communal-area-cleaning-best-practices'
  ]

  // Generate sitemap entries
  const sitemapEntries: MetadataRoute.Sitemap = []

  // Add main pages
  mainPages.forEach(page => {
    sitemapEntries.push({
      url: `${baseUrl}${page}`,
      lastModified: new Date(),
      changeFrequency: page === '' ? 'daily' : 'weekly',
      priority: page === '' ? 1 : 0.8
    })
  })

  // Add specialized landing pages
  landingPages.forEach(page => {
    sitemapEntries.push({
      url: `${baseUrl}${page}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9
    })
  })

  // Add service specific pages
  servicePages.forEach(page => {
    sitemapEntries.push({
      url: `${baseUrl}${page}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8
    })
  })

  // Add service area pages
  sitemapEntries.push({
    url: `${baseUrl}/areas`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.9
  })

  serviceAreas.forEach(area => {
    sitemapEntries.push({
      url: `${baseUrl}/areas/${area}`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9
    })
  })

  // Add blog posts
  blogPosts.forEach(post => {
    sitemapEntries.push({
      url: `${baseUrl}/blog/${post}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7
    })
  })

  return sitemapEntries
}
