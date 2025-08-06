import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create sample users
  const hashedPassword = await bcrypt.hash('password123', 12)
  
  const user1 = await prisma.user.upsert({
    where: { email: 'john@example.com' },
    update: {},
    create: {
      email: 'john@example.com',
      name: 'John Doe',
      password: hashedPassword,
    },
  })

  const user2 = await prisma.user.upsert({
    where: { email: 'jane@example.com' },
    update: {},
    create: {
      email: 'jane@example.com',
      name: 'Jane Smith',
      password: hashedPassword,
    },
  })

  // Create sample posts
  const samplePosts = [
    {
      title: 'iPhone 13 Pro - Excellent Condition',
      description: 'Selling my iPhone 13 Pro in excellent condition. 256GB storage, comes with original box and charger. No scratches or damage.',
      price: 799.99,
      category: 'Electronics',
      location: 'New York, NY',
      contactInfo: 'john@example.com',
      userId: user1.id,
    },
    {
      title: 'Modern Coffee Table',
      description: 'Beautiful modern coffee table made of solid wood. Perfect condition, moving and need to sell quickly.',
      price: 150.00,
      category: 'Furniture',
      location: 'Los Angeles, CA',
      contactInfo: 'jane@example.com',
      userId: user2.id,
    },
    {
      title: '2019 Honda Civic',
      description: 'Well-maintained Honda Civic with only 45,000 miles. Single owner, clean title, great fuel economy.',
      price: 18500.00,
      category: 'Vehicles',
      location: 'Chicago, IL',
      contactInfo: 'john@example.com',
      userId: user1.id,
    },
    {
      title: '2 Bedroom Apartment for Rent',
      description: 'Spacious 2BR apartment in downtown area. Recently renovated, includes parking and utilities.',
      price: 2200.00,
      category: 'Real Estate',
      location: 'San Francisco, CA',
      contactInfo: 'jane@example.com',
      userId: user2.id,
    },
    {
      title: 'Nike Running Shoes - Size 10',
      description: 'Barely used Nike running shoes, size 10. Only worn a few times, like new condition.',
      price: 45.00,
      category: 'Clothing',
      location: 'Miami, FL',
      contactInfo: 'john@example.com',
      userId: user1.id,
    },
    {
      title: 'Web Developer Needed',
      description: 'Looking for a skilled web developer for a 3-month contract. React/Next.js experience required.',
      price: 5000.00,
      category: 'Jobs',
      location: 'Austin, TX',
      contactInfo: 'jane@example.com',
      userId: user2.id,
    },
    {
      title: 'Guitar Lessons - Professional Teacher',
      description: 'Professional guitar teacher offering lessons for all skill levels. 10 years of teaching experience.',
      price: 50.00,
      category: 'Services',
      location: 'Nashville, TN',
      contactInfo: 'john@example.com',
      userId: user1.id,
    },
    {
      title: 'Harry Potter Book Set',
      description: 'Complete Harry Potter book set in excellent condition. Hardcover editions, no damage.',
      price: 75.00,
      category: 'Books',
      location: 'Seattle, WA',
      contactInfo: 'jane@example.com',
      userId: user2.id,
    },
  ]

  for (const post of samplePosts) {
    await prisma.post.upsert({
      where: { id: `sample-${post.title}` },
      update: {},
      create: post,
    })
  }

  console.log('Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  }) 