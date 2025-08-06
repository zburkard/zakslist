'use client'

import { Button } from '@/components/ui/button'

const categories = [
  { id: 'all', name: 'All Categories' },
  { id: 'Electronics', name: 'Electronics' },
  { id: 'Furniture', name: 'Furniture' },
  { id: 'Vehicles', name: 'Vehicles' },
  { id: 'Real Estate', name: 'Real Estate' },
  { id: 'Jobs', name: 'Jobs' },
  { id: 'Services', name: 'Services' },
  { id: 'Clothing', name: 'Clothing' },
  { id: 'Books', name: 'Books' },
  { id: 'Sports', name: 'Sports' },
  { id: 'Other', name: 'Other' },
]

interface CategoryFilterProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
}

export default function CategoryFilter({ selectedCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {categories.map((category) => (
        <Button
          key={category.id}
          variant={selectedCategory === category.id ? 'default' : 'outline'}
          size="sm"
          onClick={() => onCategoryChange(category.id)}
          className="text-sm"
        >
          {category.name}
        </Button>
      ))}
    </div>
  )
} 