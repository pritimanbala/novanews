# PostgreSQL Migration Guide

This document outlines how to migrate NovaNews from the current simple authentication system to a production-ready PostgreSQL backend.

## Current State

- **Auth**: Simple session cookies (no persistence)
- **User Data**: Not stored anywhere (stateless)
- **Saved Articles**: Browser localStorage only
- **Database**: None

## Target State

- **Auth**: PostgreSQL with bcrypt password hashing
- **User Data**: Full user profiles in database
- **Saved Articles**: Database with proper relationships
- **Database**: PostgreSQL (Supabase, Neon, or self-hosted)

## Migration Steps

### Step 1: Set Up PostgreSQL Database

Choose a provider:
- **Supabase**: Easiest with built-in authentication (recommended)
- **Neon**: Serverless PostgreSQL
- **Railway**: Simple hosting
- **Self-hosted**: On a VPS

Get your connection string and add to `.env.local`:
```env
DATABASE_URL=postgresql://user:password@host:port/dbname
```

### Step 2: Create Database Schema

Create the following tables:

#### Users Table
```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX users_email_idx ON users(email);
```

#### Saved Articles Table
```sql
CREATE TABLE saved_articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(500) NOT NULL,
  description TEXT,
  source VARCHAR(255),
  url TEXT UNIQUE NOT NULL,
  image TEXT,
  category VARCHAR(100),
  published_at TIMESTAMP,
  saved_at TIMESTAMP DEFAULT NOW(),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX saved_articles_user_id_idx ON saved_articles(user_id);
CREATE INDEX saved_articles_created_at_idx ON saved_articles(created_at DESC);
```

### Step 3: Update Database Connection

Create `lib/db.ts`:
```typescript
import { Pool } from 'pg'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

export default pool
```

Install dependency:
```bash
pnpm add pg
pnpm add -D @types/pg
```

### Step 4: Update Authentication API

Update `app/api/auth/login/route.ts`:

```typescript
import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcrypt'
import pool from '@/lib/db'

export async function POST(request: NextRequest) {
  const { email, password } = await request.json()

  // Validate input
  if (!email || !password) {
    return NextResponse.json(
      { error: 'Email and password required' },
      { status: 400 }
    )
  }

  try {
    // Check if user exists and verify password
    const result = await pool.query(
      'SELECT id, email, password_hash FROM users WHERE email = $1',
      [email]
    )

    if (result.rows.length === 0) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    const user = result.rows[0]
    const isValid = await bcrypt.compare(password, user.password_hash)

    if (!isValid) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // Create session
    const sessionToken = Buffer.from(
      JSON.stringify({ userId: user.id, email: user.email, timestamp: Date.now() })
    ).toString('base64')

    const response = NextResponse.json(
      { success: true, email: user.email }
    )

    response.cookies.set('auth_session', sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    })

    return response
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
```

Create signup endpoint `app/api/auth/signup/route.ts`:

```typescript
import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcrypt'
import pool from '@/lib/db'

export async function POST(request: NextRequest) {
  const { email, password } = await request.json()

  if (!email || !password) {
    return NextResponse.json(
      { error: 'Email and password required' },
      { status: 400 }
    )
  }

  if (password.length < 8) {
    return NextResponse.json(
      { error: 'Password must be at least 8 characters' },
      { status: 400 }
    )
  }

  try {
    // Check if user exists
    const exists = await pool.query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    )

    if (exists.rows.length > 0) {
      return NextResponse.json(
        { error: 'Email already registered' },
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user
    const result = await pool.query(
      'INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email',
      [email, hashedPassword]
    )

    const user = result.rows[0]

    // Create session
    const sessionToken = Buffer.from(
      JSON.stringify({ userId: user.id, email: user.email, timestamp: Date.now() })
    ).toString('base64')

    const response = NextResponse.json(
      { success: true, email: user.email }
    )

    response.cookies.set('auth_session', sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    })

    return response
  } catch (error) {
    console.error('Signup error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
```

Install bcrypt:
```bash
pnpm add bcrypt
pnpm add -D @types/bcrypt
```

### Step 5: Update API Routes

Update `app/api/saved-articles/route.ts`:

```typescript
import { NextRequest, NextResponse } from 'next/server'
import pool from '@/lib/db'

// Get user ID from session cookie
function getUserIdFromSession(request: NextRequest): string | null {
  const sessionToken = request.cookies.get('auth_session')?.value
  if (!sessionToken) return null

  try {
    const decoded = JSON.parse(
      Buffer.from(sessionToken, 'base64').toString('utf-8')
    )
    return decoded.userId
  } catch {
    return null
  }
}

export async function GET(request: NextRequest) {
  const userId = getUserIdFromSession(request)
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const result = await pool.query(
      'SELECT * FROM saved_articles WHERE user_id = $1 ORDER BY created_at DESC',
      [userId]
    )
    return NextResponse.json({ articles: result.rows })
  } catch (error) {
    console.error('Error fetching articles:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  const userId = getUserIdFromSession(request)
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { title, description, source, url, image, category, published_at } =
    await request.json()

  try {
    const result = await pool.query(
      `INSERT INTO saved_articles 
       (user_id, title, description, source, url, image, category, published_at) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING *`,
      [userId, title, description, source, url, image, category, published_at]
    )
    return NextResponse.json({ article: result.rows[0] })
  } catch (error) {
    console.error('Error saving article:', error)
    return NextResponse.json(
      { error: 'Failed to save article' },
      { status: 500 }
    )
  }
}
```

### Step 6: Update Components

Update `components/news-card.tsx` to use API instead of localStorage:

```typescript
const handleSaveArticle = async () => {
  try {
    const response = await fetch('/api/saved-articles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        title: article.title,
        description: article.description,
        source: article.source,
        url: article.url,
        image: article.image,
        category: article.category,
        published_at: article.published_at,
      }),
    })

    if (response.ok) {
      setIsSaved(true)
    }
  } catch (error) {
    console.error('Error saving article:', error)
  }
}
```

### Step 7: Update Library Page

Update `app/library/page.tsx` to fetch from API:

```typescript
useEffect(() => {
  const fetchSavedArticles = async () => {
    try {
      const response = await fetch('/api/saved-articles')
      if (response.ok) {
        const data = await response.json()
        setArticles(data.articles)
      }
    } catch (error) {
      console.error('Error fetching articles:', error)
    }
    setLoading(false)
  }

  fetchSavedArticles()
}, [])
```

### Step 8: Update Account Page

Update password change to verify against database:

```typescript
const handleUpdatePassword = async (e: React.FormEvent) => {
  e.preventDefault()
  setError(null)
  setSuccess(null)

  if (!password || password !== confirmPassword) {
    setError('Passwords do not match')
    return
  }

  try {
    const response = await fetch('/api/auth/change-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ newPassword: password }),
    })

    if (response.ok) {
      setSuccess('Password updated successfully')
      setPassword('')
      setConfirmPassword('')
    } else {
      const data = await response.json()
      setError(data.error)
    }
  } catch (error) {
    setError('An error occurred')
  }
}
```

Create `app/api/auth/change-password/route.ts`:

```typescript
import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcrypt'
import pool from '@/lib/db'

function getUserIdFromSession(request: NextRequest): string | null {
  const sessionToken = request.cookies.get('auth_session')?.value
  if (!sessionToken) return null

  try {
    const decoded = JSON.parse(
      Buffer.from(sessionToken, 'base64').toString('utf-8')
    )
    return decoded.userId
  } catch {
    return null
  }
}

export async function POST(request: NextRequest) {
  const userId = getUserIdFromSession(request)
  if (!userId) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { newPassword } = await request.json()

  if (newPassword.length < 8) {
    return NextResponse.json(
      { error: 'Password must be at least 8 characters' },
      { status: 400 }
    )
  }

  try {
    const hashedPassword = await bcrypt.hash(newPassword, 10)

    await pool.query(
      'UPDATE users SET password_hash = $1, updated_at = NOW() WHERE id = $2',
      [hashedPassword, userId]
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error updating password:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
```

## Testing

1. Test user signup with new credentials
2. Test login/logout
3. Test saving articles
4. Test viewing library
5. Test password change
6. Test data persistence across sessions

## Deployment

1. Add `DATABASE_URL` to Vercel environment variables
2. Run database migrations in production database
3. Deploy updated code
4. Monitor for errors in logs

## Rollback Plan

If issues occur:
1. Keep old localStorage data accessible for 30 days
2. Migrate data automatically if user signs in with localStorage saved articles
3. Have database backups ready

## Security Checklist

- [ ] Passwords hashed with bcrypt
- [ ] Database credentials in environment variables
- [ ] SQL injection prevention (using parameterized queries)
- [ ] Session token validation
- [ ] HTTPS enforced in production
- [ ] Input validation on all endpoints
- [ ] Rate limiting on auth endpoints
- [ ] CORS properly configured

## Performance Optimization

- Add database connection pooling
- Add indexes on frequently queried columns
- Cache user sessions in Redis if needed
- Implement pagination for saved articles
- Add database query monitoring

## Next Steps

After PostgreSQL migration:
1. Add email verification for new accounts
2. Implement password reset functionality
3. Add user profiles
4. Implement sharing and collaborative features
5. Add advanced search and filtering
6. Implement analytics and user insights
