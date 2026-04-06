'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Bookmark, ExternalLink, Sparkles } from 'lucide-react'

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

interface NewsCardProps {
  article: NewsArticle
}

export default function NewsCard({ article }: NewsCardProps) {
  const [isSaved, setIsSaved] = useState(false)
  const [showSummary, setShowSummary] = useState(false)
  const [summary, setSummary] = useState<string | null>(null)
  const [summarizing, setSummarizing] = useState(false)

  const handleSaveArticle = async () => {
    try {
      // Save article to localStorage for now
      const saved = JSON.parse(localStorage.getItem('saved_articles') || '[]')
      if (!saved.some((a: NewsArticle) => a.id === article.id)) {
        saved.push(article)
        localStorage.setItem('saved_articles', JSON.stringify(saved))
        setIsSaved(true)
      }
    } catch (error) {
      console.error('Error saving article:', error)
    }
  }

  const handleGetSummary = async () => {
    if (summary) {
      setShowSummary(true)
      return
    }

    setSummarizing(true)
    try {
      const response = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: article.title,
          description: article.description,
          url: article.url,
        }),
      })

      if (!response.ok) throw new Error('Failed to generate summary')

      const data = await response.json()
      setSummary(data.summary)
      setShowSummary(true)
    } catch (error) {
      console.error('Error generating summary:', error)
    } finally {
      setSummarizing(false)
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
    <>
      <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border-slate-200 dark:border-slate-800">
        <div className="flex flex-col sm:flex-row gap-4 p-4 md:p-6">
          {article.image && (
            <div className="relative w-full sm:w-56 h-40 md:h-48 flex-shrink-0">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover rounded-lg"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none'
                }}
              />
            </div>
          )}

          <div className="flex-1 flex flex-col">
            <div className="flex gap-2 mb-2">
              {article.category && (
                <Badge variant="outline">{article.category}</Badge>
              )}
              <span className="text-sm text-slate-500 dark:text-slate-400">
                {article.source}
              </span>
            </div>

            <h3 className="text-lg md:text-xl font-semibold text-slate-900 dark:text-white mb-2 line-clamp-2">
              {article.title}
            </h3>

            <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 mb-4 flex-1 line-clamp-2">
              {article.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
              <span className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
                {formatDate(article.published_at)}
              </span>

              <div className="flex flex-wrap gap-2 w-full sm:w-auto">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleGetSummary}
                  disabled={summarizing}
                  className="gap-1 md:gap-2 text-xs md:text-sm"
                >
                  <Sparkles className="w-3 md:w-4 h-3 md:h-4" />
                  <span className="hidden sm:inline">{summarizing ? 'Generating...' : 'AI Summary'}</span>
                  <span className="sm:hidden">{summarizing ? '...' : 'Summary'}</span>
                </Button>

                <Button
                  variant={isSaved ? 'default' : 'outline'}
                  size="sm"
                  onClick={handleSaveArticle}
                  className="gap-1 md:gap-2 text-xs md:text-sm"
                >
                  <Bookmark className="w-3 md:w-4 h-3 md:h-4" fill={isSaved ? 'currentColor' : 'none'} />
                  <span className="hidden sm:inline">{isSaved ? 'Saved' : 'Save'}</span>
                </Button>

                <Link href={article.url} target="_blank" rel="noopener noreferrer">
                  <Button variant="outline" size="sm" className="gap-1 md:gap-2 text-xs md:text-sm">
                    <ExternalLink className="w-3 md:w-4 h-3 md:h-4" />
                    <span className="hidden sm:inline">Read</span>
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Card>

      <Dialog open={showSummary} onOpenChange={setShowSummary}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-500" />
              AI Summary
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <h4 className="font-semibold text-slate-900 dark:text-white">
              {article.title}
            </h4>
            {summary && (
              <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                {summary}
              </p>
            )}
            <div className="flex gap-2 pt-4">
              <Link href={article.url} target="_blank" rel="noopener noreferrer" className="flex-1">
                <Button className="w-full gap-2">
                  <ExternalLink className="w-4 h-4" />
                  Read Full Article
                </Button>
              </Link>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
