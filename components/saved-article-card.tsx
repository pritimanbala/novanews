'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Trash2, ExternalLink } from 'lucide-react'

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

interface SavedArticleCardProps {
  article: NewsArticle
  onRemove: (articleId: string) => void
}

export default function SavedArticleCard({
  article,
  onRemove,
}: SavedArticleCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  return (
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
            <span className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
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

            <div className="flex gap-2 w-full sm:w-auto">
              <Link href={article.url} target="_blank" rel="noopener noreferrer" className="flex-1 sm:flex-none">
                <Button variant="outline" size="sm" className="gap-1 md:gap-2 text-xs md:text-sm w-full sm:w-auto">
                  <ExternalLink className="w-3 md:w-4 h-3 md:h-4" />
                  <span className="hidden sm:inline">Read</span>
                </Button>
              </Link>

              <Button
                variant="outline"
                size="sm"
                onClick={() => onRemove(article.id)}
                className="gap-1 md:gap-2 text-red-600 hover:text-red-700 dark:text-red-400 flex-1 sm:flex-none text-xs md:text-sm"
              >
                <Trash2 className="w-3 md:w-4 h-3 md:h-4" />
                <span className="hidden sm:inline">Delete</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}
