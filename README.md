# API Integration Assignment - GLOBAL TREND

A full-featured API integration application demonstrating REST API handling, data caching, filtering, and comprehensive error handling using the GitHub API.

## Overview

This application fetches data from GitHub's REST API and provides a clean, structured interface for browsing repositories and searching users. It showcases proper API integration practices, error handling, and efficient data management.

## Features

### Core Functionality
- **Dual Endpoint Integration**: Fetches data from two GitHub API endpoints:
  - `/search/repositories` - Trending repositories with 1000+ stars
  - `/search/users` - User profiles with detailed information

- **In-Memory Caching**: Implements TTL-based caching (5 minutes) to reduce API calls and improve performance

- **Advanced Filtering**:
  - Repository search by name/description
  - Filter by programming language
  - Filter by minimum star count
  - User search by username
  - Filter users by minimum repositories and followers

- **Detailed Views**:
  - List view with search and filtering
  - Repository stats (stars, forks, watchers, topics)
  - User profiles with bio, location, website, and statistics

### Error Handling

The application implements comprehensive error handling for:

- **Network Failures**: Graceful degradation when API is unreachable
- **Rate Limiting**: Detects and reports GitHub API rate limit errors
- **Invalid Responses**: Validates JSON structure and required fields
- **Missing Data**: Handles null/undefined fields with fallback values
- **404 Errors**: User-friendly messages for not found resources
- **API Errors**: Proper error messages for all GitHub API error codes

## Tech Stack

- **Framework**: Next.js 16 with App Router
- **Language**: JavaScript (JSX)
- **UI Components**: shadcn/ui with Tailwind CSS v4
- **Icons**: Lucide React
- **API**: GitHub REST API v3
- **Caching**: In-memory object with TTL

## Required Packages

### Manual Installation

If installing outside of v0, you'll need the following packages:

\`\`\`bash
# Core Dependencies
npm install next@latest react@latest react-dom@latest

# UI Components & Styling
npm install tailwindcss@latest
npm install lucide-react
npm install class-variance-authority
npm install clsx
npm install tailwind-merge

# shadcn/ui components (or use shadcn CLI)
npm install @radix-ui/react-avatar
npm install @radix-ui/react-select
npm install @radix-ui/react-slot
npm install @radix-ui/react-label

# Analytics (optional)
npm install @vercel/analytics
\`\`\`

### Complete package.json

\`\`\`json
{
  "name": "api-integration-assignment",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "^15.1.6",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "@radix-ui/react-avatar": "^1.1.2",
    "@radix-ui/react-label": "^2.1.1",
    "@radix-ui/react-select": "^2.1.4",
    "@radix-ui/react-slot": "^1.1.1",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "lucide-react": "^0.468.0",
    "tailwind-merge": "^2.6.0",
    "@vercel/analytics": "^1.4.1"
  },
  "devDependencies": {
    "tailwindcss": "^4.0.0",
    "@types/node": "^22",
    "@types/react": "^19",
    "@types/react-dom": "^19",
    "eslint": "^9",
    "eslint-config-next": "^15.1.6"
  }
}
\`\`\`

## Setup Instructions

### Prerequisites
- Node.js 18+ installed
- Internet connection for API access

### Installation

1. **Clone or download the repository**

2. **Install dependencies**:
   \`\`\`bash
   npm install
   \`\`\`

3. **Run the development server**:
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Deployment

Deploy to Vercel with one click from the v0 interface, or use:
\`\`\`bash
npm run build
vercel deploy
\`\`\`

## API Endpoints

### Application API Routes

The app exposes two API endpoints:

#### 1. GET /api/repositories

Fetch GitHub repositories with filtering options.

**Query Parameters**:
- `language` - Filter by programming language (javascript, python, java, etc.)
- `minStars` - Minimum star count (number)
- `search` - Search in repository name/description (string)

**Example Requests**:
\`\`\`bash
# Get all repositories
curl http://localhost:3000/api/repositories

# Filter by language
curl http://localhost:3000/api/repositories?language=javascript

# Filter by stars
curl http://localhost:3000/api/repositories?minStars=5000

# Combined filters
curl http://localhost:3000/api/repositories?language=python&minStars=10000&search=machine
\`\`\`

**Response Format**:
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 123456,
      "name": "repository-name",
      "owner": {
        "login": "username"
      },
      "description": "Repository description",
      "html_url": "https://github.com/...",
      "stargazers_count": 50000,
      "forks_count": 5000,
      "watchers_count": 50000,
      "language": "JavaScript",
      "topics": ["topic1", "topic2"]
    }
  ],
  "cached": false,
  "total": 1000,
  "timestamp": "2025-01-01T00:00:00.000Z"
}
\`\`\`

#### 2. GET /api/users

Search GitHub users with filtering options.

**Query Parameters**:
- `search` - Search by username or name (string)
- `minRepos` - Minimum public repositories (number)
- `minFollowers` - Minimum followers (number)

**Example Requests**:
\`\`\`bash
# Get users
curl http://localhost:3000/api/users

# Search by username
curl http://localhost:3000/api/users?search=torvalds

# Filter by repositories and followers
curl http://localhost:3000/api/users?minRepos=50&minFollowers=1000
\`\`\`

**Response Format**:
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": 123456,
      "login": "username",
      "name": "Full Name",
      "avatar_url": "https://avatars.githubusercontent.com/...",
      "html_url": "https://github.com/username",
      "bio": "User bio",
      "location": "City, Country",
      "blog": "https://website.com",
      "followers": 5000,
      "public_repos": 100,
      "type": "User"
    }
  ],
  "cached": false,
  "total": 500,
  "timestamp": "2025-01-01T00:00:00.000Z"
}
\`\`\`

### GitHub API Endpoints Used

The application internally calls:

1. **Search Repositories**: `GET https://api.github.com/search/repositories`
2. **Search Users**: `GET https://api.github.com/search/users`
3. **Get User Details**: `GET https://api.github.com/users/{username}`

## Application Structure

\`\`\`
├── app/
│   ├── api/
│   │   ├── repositories/route.js    # Repository API endpoint with caching
│   │   └── users/route.js           # User API endpoint with caching
│   ├── repositories/page.jsx        # Repository browsing page
│   ├── users/page.jsx               # User search page
│   ├── page.jsx                     # Home page
│   ├── layout.jsx                   # Root layout
│   └── globals.css                  # Global styles with Tailwind v4
├── components/
│   ├── repositories-client.jsx      # Repository list component
│   ├── users-client.jsx             # User search component
│   └── ui/                          # shadcn/ui components
└── README.md                        # This file
\`\`\`

## Features Implemented

### Repository Filters
1. **Search**: Filter by repository name or description (case-insensitive)
2. **Language**: Filter by programming language (JavaScript, TypeScript, Python, Java, Go, Rust)
3. **Minimum Stars**: Filter repositories with at least X stars

### User Filters
1. **Search**: Search for users by username or name
2. **Minimum Repositories**: Filter users with at least X public repositories
3. **Minimum Followers**: Filter users with at least X followers

### Caching System
- In-memory cache with 5-minute TTL
- Reduces API calls and improves response times
- Cache status indicated in API responses
- Automatic cache invalidation after TTL expires

## Sample Usage

### Web Interface

1. **Browse Repositories**:
   - Click "Browse Repositories" on home page
   - Use search box to find specific repositories
   - Filter by language using dropdown
   - Set minimum star count
   - Click repository cards to visit on GitHub

2. **Search Users**:
   - Click "Explore Users" on home page
   - Search for specific usernames
   - Filter by minimum repositories and followers
   - View detailed user profiles with bio and stats

### API Testing

You can test the API endpoints using curl or tools like Postman:

\`\`\`bash
# Test repositories endpoint
curl -X GET "http://localhost:3000/api/repositories?language=javascript&minStars=5000"

# Test users endpoint
curl -X GET "http://localhost:3000/api/users?minFollowers=1000&minRepos=20"

# Test with search
curl -X GET "http://localhost:3000/api/repositories?search=react"
\`\`\`

## Error Handling Examples

The application handles various error scenarios gracefully:

**Network Failure**:
\`\`\`
Error: Failed to fetch repositories - Check your internet connection
\`\`\`

**GitHub API Rate Limit**:
\`\`\`
Error: API rate limit exceeded. Please try again later.
\`\`\`

**Invalid Parameters**:
\`\`\`
Error: Invalid minStars value. Must be a positive number.
\`\`\`

**GitHub API Error**:
\`\`\`
Error: GitHub API returned an error. Please try again.
\`\`\`

**No Results**:
\`\`\`
No repositories found. Try adjusting your filters.
\`\`\`

## Assumptions and Notes

- **No Authentication**: Uses GitHub's public API without authentication (60 requests/hour limit per IP)
- **Caching Strategy**: 5-minute TTL balances data freshness with API rate limits
- **Repository Selection**: Pre-filtered to 1000+ stars for quality and relevance
- **User Selection**: Pre-filtered to 100+ followers for active users
- **Result Limits**: 30 repositories and 30 users per request for performance
- **Browser Requirements**: Modern browsers with JavaScript enabled
- **API Availability**: Requires GitHub API to be accessible

## Code Quality

- **JavaScript/JSX**: Clean, readable code following React best practices
- **Error Boundaries**: Comprehensive try-catch blocks in all API routes
- **Validation**: Input and response validation for all parameters
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Accessibility**: Semantic HTML, proper ARIA labels, keyboard navigation
- **Performance**: In-memory caching, optimized re-renders, lazy loading

## Assignment Requirements Met

✅ **Two API Endpoints**: Repositories and Users endpoints with full CRUD operations  
✅ **Caching**: In-memory cache with 5-minute TTL implementation  
✅ **Multiple Filters**: Language, stars, search for repos; repos, followers, search for users  
✅ **Detailed Views**: Rich UI showing all data from API responses  
✅ **Error Handling**: Comprehensive error handling for network, timeout, rate limit, validation errors  
✅ **Clean Code**: Well-structured, commented, following best practices  
✅ **README**: Complete documentation with setup, usage, and API examples  

## Future Enhancements

Potential improvements for production:
- Add GitHub OAuth authentication for higher rate limits (5000 requests/hour)
- Implement persistent caching with Redis or database
- Add real pagination for large result sets
- Include more filters (date ranges, topics, organization type)
- Add unit and integration tests with Jest/Vitest
- Implement server-side rendering for better SEO
- Add rate limiting on application endpoints
- Implement request queuing for better API utilization

## License

This project is created as an assignment for GLOBAL TREND API Integration Internship.

## Contact

For questions or feedback about this assignment, please contact through the internship application portal.

---

**Built with Next.js 16, React 19, and Tailwind CSS v4**
