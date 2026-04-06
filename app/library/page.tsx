'use client'

import { useEffect, useState } from 'react'
import Navigation from '@/components/navigation'
import SavedArticleCard from '@/components/saved-article-card'
import { Button } from '@/components/ui/button'
import { Trash2, BookOpen } from 'lucide-react'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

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

export default function LibraryPage() {
  const [articles, setArticles] = useState<NewsArticle[]>([])
  const [loading, setLoading] = useState(true)
  const [showDeleteAll, setShowDeleteAll] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('saved_articles')
    if (saved) {
      setArticles(JSON.parse(saved))
    }
    setLoading(false)
  }, [])

  const handleRemoveArticle = (articleId: string) => {
    const updated = articles.filter((a) => a.id !== articleId)
    setArticles(updated)
    localStorage.setItem('saved_articles', JSON.stringify(updated))
  }

  const handleClearAll = () => {
    setArticles([])
    localStorage.removeItem('saved_articles')
    setShowDeleteAll(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
        <Navigation />
        <div className="flex items-center justify-center h-96">
          <div className="text-lg text-slate-500">Loading...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      <Navigation />

      <main className="max-w-6xl mx-auto px-4 py-8 md:py-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 md:mb-12 gap-4">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-2">
              My Library
            </h1>
            <p className="text-base md:text-lg text-slate-600 dark:text-slate-300">
              {articles.length} saved {articles.length === 1 ? 'article' : 'articles'}
            </p>
          </div>

          {articles.length > 0 && (
            <Button
              variant="outline"
              onClick={() => setShowDeleteAll(true)}
              className="gap-2 text-red-600 hover:text-red-700 dark:text-red-400 w-full sm:w-auto"
            >
              <Trash2 className="w-4 h-4" />
              Clear All
            </Button>
          )}
        </div>

        {articles.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <BookOpen className="w-16 h-16 text-slate-300 dark:text-slate-700 mb-4" />
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">
              No saved articles yet
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-center max-w-md">
              Start building your library by saving articles from the news feed. Your saved articles will appear here.
            </p>
          </div>
        ) : (
          <div className="grid gap-6">
            {articles.map((article) => (
              <SavedArticleCard
                key={article.id}
                article={article}
                onRemove={handleRemoveArticle}
              />
            ))}
          </div>
        )}
      </main>

      <AlertDialog open={showDeleteAll} onOpenChange={setShowDeleteAll}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Clear Library</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete all {articles.length} saved articles? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex gap-3 justify-end">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleClearAll}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete All
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
