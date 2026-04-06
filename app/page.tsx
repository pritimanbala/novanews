'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Sparkles, Zap, BookOpen, TrendingUp } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">N</span>
              </div>
              <span className="text-xl font-bold text-slate-900 dark:text-white">
                NovaNews
              </span>
            </div>
            <Link href="/login">
              <Button>Sign In</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-4 py-16 md:py-24">
        <div className="text-center mb-16">
          <div className="inline-block mb-6">
            <div className="flex items-center gap-2 px-4 py-2 bg-blue-100 dark:bg-blue-900/30 rounded-full border border-blue-200 dark:border-blue-800">
              <Sparkles className="w-4 h-4 text-blue-600 dark:text-blue-400" />
              <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                AI-Powered News Intelligence
              </span>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
            Stay Informed with{' '}
            <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
              AI Insights
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-8 max-w-3xl mx-auto">
            Get intelligent summaries of global headlines instantly. Stay ahead with AI-powered news analysis that saves you hours.
          </p>

          <div className="flex gap-4 justify-center flex-wrap mb-16">
            <Link href="/login">
              <Button size="lg" className="gap-2">
                Get Started Free
              </Button>
            </Link>
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="p-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4">
              <Zap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
              Instant Summaries
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Get AI-generated summaries of any article in seconds. Understand the news without reading lengthy articles.
            </p>
          </div>

          <div className="p-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
              Global Coverage
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Access news from thousands of sources across all categories. Never miss what&apos;s happening in your field.
            </p>
          </div>

          <div className="p-8 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4">
              <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
              Smart Library
            </h3>
            <p className="text-slate-600 dark:text-slate-400">
              Save articles for later reading. Organize your news collection with smart categorization and search.
            </p>
          </div>
        </div>

      
         <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-6">
              Why Choose NovaNews?
            </h2>
            <ul className="space-y-4">
              {[
                'Save 10+ hours per week on news reading',
                'Get AI-powered insights on any topic',
                'Search and filter from millions of articles',
                'Build a personalized news library',
                'Access articles without paywalls',
                'Powered by cutting-edge AI technology',
              ].map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-green-600 dark:text-green-400 font-bold text-sm">✓</span>
                  </div>
                  <span className="text-lg text-slate-700 dark:text-slate-300">
                    {benefit}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 rounded-2xl p-12 border border-blue-200 dark:border-blue-800">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
              Get Started Today
            </h3>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              Join thousands of professionals who use NovaNews to stay informed and save time.
            </p>
            <Link href="/login">
              <Button size="lg" className="w-full">
                Start Free Trial
              </Button>
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 text-center mt-4">
              No credit card required. Get instant access.
            </p>
          </div>
        </div>

  
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-t border-slate-200 dark:border-slate-800">
          {[
            { label: 'News Sources', value: '10,000+' },
            { label: 'Articles Daily', value: '100,000+' },
            { label: 'Categories', value: '25+' },
            { label: 'Active Users', value: '50,000+' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                {stat.value}
              </div>
              <div className="text-slate-600 dark:text-slate-400">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </main>

{/*
      <div className="bg-blue-600 dark:bg-blue-900 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Transform How You Read News?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Join thousands of users saving hours every week with AI-powered news summaries.
          </p>
          <Link href="/login">
            <Button size="lg" variant="secondary">
              Get Started Free Today
            </Button>
          </Link>
        </div>
      </div>

  
      <footer className="bg-slate-900 dark:bg-slate-950 text-slate-400 py-8">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-blue-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-xs">N</span>
              </div>
              <span className="font-semibold">NovaNews</span>
            </div>
            <p className="text-sm">
              © 2024 NovaNews. All rights reserved.
            </p>
          </div>
        </div>
      </footer> */}
    </div>
  )
}
