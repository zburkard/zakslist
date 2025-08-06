import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MapPin, Calendar, User } from 'lucide-react'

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

interface PostCardProps {
  post: Post
  onClick: (post: Post) => void
}

export default function PostCard({ post, onClick }: PostCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    })
  }

  return (
    <Card 
      className="hover:shadow-lg transition-shadow cursor-pointer group"
      onClick={() => onClick(post)}
    >
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg font-semibold line-clamp-2 group-hover:text-blue-600 transition-colors">
            {post.title}
          </CardTitle>
          <span className="text-lg font-bold text-green-600">
            {formatPrice(post.price)}
          </span>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <MapPin className="h-4 w-4" />
          <span>{post.location}</span>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <p className="text-gray-600 line-clamp-3 mb-4">
          {post.description}
        </p>
        <div className="flex justify-between items-center text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <User className="h-4 w-4" />
            <span>{post.user.name}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar className="h-4 w-4" />
            <span>{formatDate(post.createdAt)}</span>
          </div>
        </div>
        <div className="mt-3">
          <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
            {post.category}
          </span>
        </div>
      </CardContent>
    </Card>
  )
} 