'use client'

import { useEffect, useState } from 'react'
import NewsCard from '@/components/news-card'
import { Spinner } from '@/components/ui/spinner'

interface NewsArticle {
  id: string
  title: string
  description: string
  source: string
  url: string
  image?: string
  category?: string
  published_at: string
}

interface NewsFeedProps {
  searchQuery: string
  selectedCategory: string
}

export default function NewsFeed({
  searchQuery,
  selectedCategory,
}: NewsFeedProps) {
  const [articles, setArticles] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true)
      setError(null)
      try {
        const params = new URLSearchParams()
        if (searchQuery) params.append('q', searchQuery)
        if (selectedCategory) params.append('category', selectedCategory)

        const response = await fetch(`/api/news?${params.toString()}`)
        if (!response.ok) throw new Error('Failed to fetch news')

        const data = await response.json()
        setArticles(data.articles || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred')
      } finally {
        setLoading(false)
      }
    }

    fetchNews()
  }, [searchQuery, selectedCategory])

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Spinner />
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-red-600 dark:text-red-400">{error}</p>
      </div>
    )
  }

  if (articles.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-lg text-slate-600 dark:text-slate-400">
          No articles found. Try a different search.
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-6">
      {articles.map((article) => (
        <NewsCard
          key={article.id}
          article={article}
          user={user}
        />
      ))}
    </div>
  )
}
