# NovaNews - AI-Powered News Intelligence Platform

A modern SaaS application for intelligent news aggregation and AI-powered article summarization.

## Project Overview

NovaNews is a web-based news platform that combines real-time news aggregation with AI-powered content analysis. The application features:

- **Landing Page**: Marketing site showcasing features and benefits
- **User Authentication**: Simple email/password login and signup
- **News Dashboard**: Browse and search millions of articles across 25+ categories
- **AI Summaries**: Get 2-sentence summaries of any article using Google Gemini API
- **Personal Library**: Save and manage your favorite articles
- **Account Settings**: Manage your account and preferences

## Tech Stack

- **Frontend**: Next.js 16, React 19, TypeScript
- **Styling**: Tailwind CSS v4, shadcn/ui components
- **Authentication**: Simple session-based auth with HTTP-only cookies
- **Storage**: localStorage for article saves (ready to migrate to PostgreSQL)
- **APIs**: 
  - News API for article data
  - Google Gemini API for AI summaries
- **Deployment**: Vercel

## Project Structure

```
app/
  page.tsx              # Landing page (public)
  login/               # Login page
  signup/              # Signup page
  dashboard/           # Protected news dashboard
  library/             # Saved articles library
  account/             # Account settings
  api/
    auth/              # Authentication endpoints
    news/              # News fetching endpoint
    summarize/         # AI summarization endpoint

components/
  navigation.tsx       # Top navigation bar
  news-feed.tsx       # News article list
  news-card.tsx       # Individual article card
  search-bar.tsx      # Search and filter controls
  saved-article-card.tsx  # Saved article display
  
lib/
  utils.ts            # Utility functions

middleware.ts         # Route protection and auth check
```

## Setup Instructions

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Environment Variables
Create a `.env.local` file with:

```env
# News API (get from https://newsapi.org)
NEWS_API_KEY=your_news_api_key

# Google Gemini API (get from https://makersuite.google.com)
GEMINI_API_KEY=your_gemini_api_key
```

### 3. Run Development Server
```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features

### Public Pages
- **Landing Page** (`/`) - Marketing homepage with feature overview
- **Login** (`/login`) - User authentication
- **Signup** (`/signup`) - New account creation

### Protected Pages (Require Login)
- **Dashboard** (`/dashboard`) - Browse and search news articles
- **Library** (`/library`) - View and manage saved articles
- **Account** (`/account`) - Manage password and account settings

## Authentication Flow

The app uses simple session-based authentication:

1. User enters email and password on login/signup page
2. Credentials are sent to `/api/auth/login` endpoint
3. Server creates session cookie (httpOnly, secure)
4. Middleware checks for session on protected routes
5. User redirected to login if session missing
6. Logout clears the session cookie

**Note**: This is a basic implementation. For production with PostgreSQL:
- Hash passwords with bcrypt
- Store user data in database
- Use JWT tokens or secure sessions
- Implement proper validation and error handling

## Data Persistence

### Current Implementation
- User sessions: HTTP-only cookies
- Saved articles: Browser localStorage
- Search preferences: Component state

### Migration to PostgreSQL
When ready to connect PostgreSQL:

1. Create users table with email/password
2. Create saved_articles table
3. Update API endpoints to read/write from database
4. Remove localStorage usage in components
5. Add database connection to lib/db.ts

## API Routes

### `/api/auth/login` (POST)
Authenticates user and creates session.

Request:
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

Response:
```json
{
  "success": true,
  "email": "user@example.com"
}
```

### `/api/auth/logout` (POST)
Clears user session.

### `/api/news` (GET)
Fetches news articles.

Query params:
- `q`: Search query
- `category`: News category
- `page`: Page number (pagination)

### `/api/summarize` (POST)
Generates AI summary of an article.

Request:
```json
{
  "title": "Article Title",
  "description": "Article description",
  "content": "Full article content"
}
```

## Environment Variables Reference

| Variable | Source | Purpose |
|----------|--------|---------|
| `NEWS_API_KEY` | https://newsapi.org | Fetch news articles |
| `GEMINI_API_KEY` | https://makersuite.google.com | Generate AI summaries |

## Styling

The app uses Tailwind CSS v4 with a clean, modern design:

- **Color Scheme**: Blue primary (#0066FF), slate grays for backgrounds
- **Typography**: Geist font family
- **Components**: shadcn/ui for consistent UI
- **Responsive**: Mobile-first design, optimized for all screen sizes

## Browser Support

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Guidelines

### Adding New Pages
1. Create file in `app/` directory
2. Use `'use client'` for interactive components
3. Add to Navigation if accessible when logged in
4. Protect with middleware if needed

### Adding Components
1. Create in `components/` directory
2. Keep components small and focused
3. Use shadcn/ui components when possible
4. Type all props with TypeScript

### API Routes
1. Create in `app/api/` directory
2. Use Route Handlers (not pages)
3. Validate all inputs
4. Return proper status codes

## Deployment

### Deploy to Vercel (Recommended)
1. Push code to GitHub
2. Import project in Vercel dashboard
3. Add environment variables
4. Deploy

### Environment Variables in Production
Set these in Vercel project settings:
- `NEWS_API_KEY`
- `GEMINI_API_KEY`

## Future Enhancements

- [ ] PostgreSQL integration for data persistence
- [ ] Email verification for signup
- [ ] Password reset functionality
- [ ] User preferences and notifications
- [ ] Advanced search and filtering
- [ ] Article sharing functionality
- [ ] Dark mode toggle
- [ ] Multiple language support
- [ ] Mobile app (React Native)

## Troubleshooting

### Login not working
- Check that auth session cookie is being set
- Verify middleware configuration
- Check browser cookie settings

### News not loading
- Verify `NEWS_API_KEY` is set correctly
- Check News API rate limits
- Review API response in browser console

### AI summaries not working
- Verify `GEMINI_API_KEY` is set correctly
- Check Google Gemini API quota
- Ensure article has sufficient content

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the code comments in relevant files
3. Check API documentation links above
4. Review browser console for errors

## License

MIT License - feel free to use for personal or commercial projects.

## Author

Created with v0.app

---

**Ready for PostgreSQL Integration**: This codebase is structured to easily migrate to PostgreSQL. When you're ready to connect your PostgreSQL database, update the API routes to read/write from the database instead of using localStorage and simple session cookies.
