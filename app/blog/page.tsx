
import React from 'react'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import BreadcrumbSchema from '@/components/breadcrumb-schema'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, Clock, User } from 'lucide-react'
import Link from 'next/link'
import { Metadata } from 'next'
import { blogPosts } from '@/lib/blog-posts'

export const metadata: Metadata = {
  title: 'Blog - Commercial Cleaning Tips & Insights | MCS Cleaning',
  description: 'Expert tips and insights on commercial cleaning, office hygiene, healthcare facility cleaning, and more from MCS Cleaning professionals in North West London.',
  keywords: 'commercial cleaning tips, office cleaning advice, healthcare cleaning, cleaning industry insights, North West London cleaning',
}

export default function BlogPage() {
  const blogPostsArray = Object.values(blogPosts)
  
  return (
    <div className="min-h-screen">
      <Navigation />
      <BreadcrumbSchema />
      <main>
        {/* Hero Section */}
        <section className="bg-brand-navy text-white py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Cleaning Industry Insights & Tips
              </h1>
              <p className="text-xl text-blue-100">
                Expert advice and insights from MCS Cleaning professionals. Stay updated with the latest cleaning trends, techniques, and industry standards.
              </p>
            </div>
          </div>
        </section>

        {/* Blog Posts Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPostsArray.map((post) => (
                <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                      <Badge variant="secondary" className="bg-brand-gold/10 text-brand-navy">
                        {post.category}
                      </Badge>
                    </div>
                    
                    <h2 className="text-xl font-bold text-gray-800 mb-3 hover:text-brand-navy transition-colors">
                      <Link href={`/blog/${post.id}`}>
                        {post.title}
                      </Link>
                    </h2>
                    
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          {post.author}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {new Date(post.date).toLocaleDateString('en-GB')}
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {post.readTime}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
