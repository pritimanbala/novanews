'use client'

import { useState } from 'react'
import NewsFeed from '@/components/news-feed'
import SearchBar from '@/components/search-bar'
import Navigation from '@/components/navigation'

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <Navigation />
      
      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <div className="mb-8 md:mb-12">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-6 bg-blue-500 rounded-full"></div>
            <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide">
              News Intelligence
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-4 leading-tight">
            Stay Informed with{' '}
            <span className="bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
              AI Insights
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-3xl">
            Discover global headlines with intelligent AI-powered summaries. Get the stories that matter, instantly understood.
          </p>
        </div>

        <SearchBar
          onSearch={setSearchQuery}
          onCategoryChange={setSelectedCategory}
        />

        <NewsFeed
          searchQuery={searchQuery}
          selectedCategory={selectedCategory}
        />
      </main>
    </div>
  )
}
