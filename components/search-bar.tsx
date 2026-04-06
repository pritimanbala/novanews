'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Search, X } from 'lucide-react'

interface SearchBarProps {
  onSearch: (query: string) => void
  onCategoryChange: (category: string) => void
}

const CATEGORIES = [
  'Technology',
  'Science',
  'Finance',
  'Health',
  'Sports',
  'Entertainment',
  'World News',
]

export default function SearchBar({
  onSearch,
  onCategoryChange,
}: SearchBarProps) {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(query)
  }

  const handleCategoryClick = (category: string) => {
    const newCategory = activeCategory === category ? '' : category
    setActiveCategory(newCategory)
    onCategoryChange(newCategory)
  }

  const clearSearch = () => {
    setQuery('')
    setActiveCategory('')
    onSearch('')
    onCategoryChange('')
  }

  return (
    <div className="mb-8 md:mb-12">
      <form onSubmit={handleSearch} className="mb-6">
        <div className="relative flex flex-col sm:flex-row gap-2">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search news by keyword..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-10 h-11 w-full"
            />
          </div>
          <Button type="submit" className="px-6 h-11 w-full sm:w-auto">
            Search
          </Button>
          {(query || activeCategory) && (
            <Button
              type="button"
              variant="outline"
              onClick={clearSearch}
              className="px-6 h-11 gap-2 w-full sm:w-auto"
            >
              <X className="w-4 h-4" />
              Clear
            </Button>
          )}
        </div>
      </form>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? 'default' : 'outline'}
            size="sm"
            onClick={() => handleCategoryClick(category)}
            className="rounded-full text-xs sm:text-sm"
          >
            {category}
          </Button>
        ))}
      </div>
    </div>
  )
}
