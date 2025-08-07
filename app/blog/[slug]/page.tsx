
import React from 'react'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'
import BreadcrumbSchema from '@/components/breadcrumb-schema'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, Clock, User, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { blogPosts } from '@/lib/blog-posts'

export async function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({
    slug: slug,
  }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = blogPosts[params.slug]
  
  if (!post) {
    return {
      title: 'Blog Post Not Found | MCS Cleaning',
      description: 'The requested blog post could not be found.'
    }
  }

  return {
    title: `${post.title} | MCS Cleaning Blog`,
    description: post.excerpt,
    keywords: post.keywords.join(', '),
  }
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug]

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      <BreadcrumbSchema />
      <main>
        {/* Article Header */}
        <section className="bg-gray-50 py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-brand-navy hover:text-brand-gold transition-colors mb-8"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>
              
              <div className="flex items-center gap-2 mb-4">
                <Badge variant="secondary" className="bg-brand-gold/10 text-brand-navy">
                  {post.category}
                </Badge>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {post.title}
              </h1>
              
              <p className="text-xl text-gray-600 mb-6">
                {post.excerpt}
              </p>
              
              <div className="flex items-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  {post.author}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {new Date(post.date).toLocaleDateString('en-GB')}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {post.readTime}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="p-8">
                <div 
                  className="prose prose-lg max-w-none prose-headings:text-brand-navy prose-a:text-brand-navy hover:prose-a:text-brand-gold"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />
              </Card>
              
              {/* Call to Action */}
              <div className="mt-12 p-8 bg-brand-navy text-white rounded-lg text-center">
                <h3 className="text-2xl font-bold mb-4">Need Professional Cleaning Services?</h3>
                <p className="text-blue-100 mb-6">
                  Contact MCS Cleaning for expert commercial cleaning services in Harrow, Watford, and North West London.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/#contact"
                    className="bg-brand-gold text-brand-navy px-6 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-colors"
                  >
                    Get a Quote
                  </Link>
                  <Link
                    href="/blog"
                    className="border border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-brand-navy transition-colors"
                  >
                    Read More Articles
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
