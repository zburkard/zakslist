# ZaksList - Modern Marketplace

A modernized, sleek version of Craigslist built with Next.js, TypeScript, and Tailwind CSS. Users can create posts to sell items with descriptions and prices.

## Features

- 🏠 **Modern UI/UX** - Clean, responsive design with smooth animations
- 🔍 **Search & Filter** - Search posts by title/description and filter by category
- 👤 **User Authentication** - Register, login, and manage your account
- 📝 **Create Posts** - Easy-to-use form for creating new listings
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- 🗄️ **Database** - SQLite database with Prisma ORM
- 🔒 **Secure** - Password hashing and input validation

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS 4, Radix UI components
- **Database**: SQLite with Prisma ORM
- **Authentication**: bcryptjs for password hashing
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd zakslist
```

2. Install dependencies:
```bash
npm install
```

3. Set up the database:
```bash
npx prisma db push
```

4. Seed the database with sample data:
```bash
npm run seed
```

5. Start the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Sample Accounts

The seed script creates two sample accounts:

- **Email**: john@example.com, **Password**: password123
- **Email**: jane@example.com, **Password**: password123

### Features

1. **Browse Posts**: View all available posts on the homepage
2. **Search**: Use the search bar to find specific items
3. **Filter**: Click category buttons to filter posts
4. **Create Account**: Register for a new account
5. **Sign In**: Login with existing credentials
6. **Create Post**: Click "Post Ad" to create a new listing
7. **View Details**: Click on any post to see more information

## Project Structure

```
src/
├── app/                 # Next.js app directory
│   ├── api/            # API routes
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/         # React components
│   ├── ui/            # Reusable UI components
│   ├── Header.tsx     # Navigation header
│   ├── PostCard.tsx   # Individual post display
│   ├── CreatePostModal.tsx # Post creation modal
│   ├── LoginModal.tsx # Authentication modal
│   └── CategoryFilter.tsx # Category filtering
└── lib/               # Utility functions
    ├── prisma.ts      # Database client
    └── utils.ts       # Helper functions
```

## API Endpoints

- `GET /api/posts` - Get all posts with pagination and filtering
- `POST /api/posts` - Create a new post
- `POST /api/users` - Register a new user
- `POST /api/auth/login` - User login

## Database Schema

### User
- id, email, name, password, createdAt, updatedAt

### Post
- id, title, description, price, category, location, images, contactInfo, isActive, createdAt, updatedAt, userId

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).
