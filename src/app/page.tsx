'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import PostCard from '@/components/PostCard'
import CreatePostModal from '@/components/CreatePostModal'
import LoginModal from '@/components/LoginModal'
import CategoryFilter from '@/components/CategoryFilter'
import { Button } from '@/components/ui/button'
import { Loader2, Package } from 'lucide-react'

interface Post {
  id: string
  title: string
  description: string
  price: number
  category: string
  location: string
  createdAt: string
  user: {
    name: string
  }
}

interface User {
  id: string
  name: string
  email: string
}

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([])
  const [user, setUser] = useState<User | null>(null)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)

  // Load posts
  const loadPosts = async (page = 1, category = selectedCategory, search = searchQuery) => {
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: '12',
      })

      if (category && category !== 'all') {
        params.append('category', category)
      }

      if (search) {
        params.append('search', search)
      }

      const response = await fetch(`/api/posts?${params}`)
      const data = await response.json()

      if (page === 1) {
        setPosts(data.posts)
      } else {
        setPosts(prev => [...prev, ...data.posts])
      }

      setHasMore(data.posts.length === 12)
      setCurrentPage(page)
    } catch (error) {
      console.error('Error loading posts:', error)
    } finally {
      setIsLoading(false)
    }
  }

  // Load more posts
  const loadMore = () => {
    if (!isLoading && hasMore) {
      loadPosts(currentPage + 1, selectedCategory, searchQuery)
    }
  }

  // Handle search
  const handleSearch = (query: string) => {
    setSearchQuery(query)
    setCurrentPage(1)
    loadPosts(1, selectedCategory, query)
  }

  // Handle category change
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
    setCurrentPage(1)
    loadPosts(1, category, searchQuery)
  }

  // Handle create post
  const handleCreatePost = async (postData: any) => {
    try {
      const response = await fetch('/api/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(postData),
      })

      if (response.ok) {
        // Reload posts to show the new one
        loadPosts(1, selectedCategory, searchQuery)
      } else {
        throw new Error('Failed to create post')
      }
    } catch (error) {
      console.error('Error creating post:', error)
      alert('Failed to create post. Please try again.')
    }
  }

  // Handle post click
  const handlePostClick = (post: Post) => {
    // For now, just show an alert with post details
    alert(`Post: ${post.title}\nPrice: $${post.price}\nContact: ${post.contactInfo || 'No contact info'}`)
  }

  // Handle login
  const handleLogin = (user: User) => {
    setUser(user)
  }

  // Handle register
  const handleRegister = (user: User) => {
    setUser(user)
  }

  // Handle logout
  const handleLogout = () => {
    setUser(null)
  }

  // Load initial data
  useEffect(() => {
    loadPosts()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        onSearch={handleSearch}
        onCreatePost={() => setIsCreateModalOpen(true)}
        user={user}
        onLogout={handleLogout}
        onLogin={() => setIsLoginModalOpen(true)}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Filter */}
        <CategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
        />

        {/* Posts Grid */}
        {isLoading && posts.length === 0 ? (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-12">
            <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No posts found</h3>
            <p className="text-gray-500">Try adjusting your search or category filter.</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  onClick={handlePostClick}
                />
              ))}
            </div>

            {/* Load More Button */}
            {hasMore && (
              <div className="flex justify-center mt-8">
                <Button
                  onClick={loadMore}
                  disabled={isLoading}
                  variant="outline"
                  className="flex items-center space-x-2"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : null}
                  <span>Load More</span>
                </Button>
              </div>
            )}
          </>
        )}
      </main>

      {/* Create Post Modal */}
      {user && (
        <CreatePostModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          onSubmit={handleCreatePost}
          user={user}
        />
      )}

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLogin={handleLogin}
        onRegister={handleRegister}
      />
    </div>
  )
}
