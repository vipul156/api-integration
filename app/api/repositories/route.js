import { NextResponse } from "next/server"

// In-memory cache
const cache = {
  data: null,
  timestamp: null,
  ttl: 5 * 60 * 1000, // 5 minutes
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url)
    const language = searchParams.get("language")
    const minStars = searchParams.get("minStars")
    const search = searchParams.get("search")

    // Build cache key
    const cacheKey = `${language || "all"}-${minStars || "0"}-${search || ""}`

    // Check cache
    if (cache.data && cache.timestamp && Date.now() - cache.timestamp < cache.ttl) {
      const filteredData = filterRepositories(cache.data, { language, minStars, search })
      return NextResponse.json({
        success: true,
        data: filteredData,
        cached: true,
        timestamp: new Date().toISOString(),
      })
    }

    // Build GitHub API query
    let query = "stars:>1000"
    if (language && language !== "all") {
      query += ` language:${language}`
    }
    if (search) {
      query += ` ${search} in:name,description`
    }

    // Fetch from GitHub API
    const response = await fetch(
      `https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=30`,
      {
        headers: {
          Accept: "application/vnd.github.v3+json",
          "User-Agent": "API-Integration-App",
        },
        next: { revalidate: 300 }, // Cache for 5 minutes
      },
    )

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || "Failed to fetch repositories")
    }

    const data = await response.json()

    // Update cache
    cache.data = data.items || []
    cache.timestamp = Date.now()

    // Apply filters
    const filteredData = filterRepositories(cache.data, { language, minStars, search })

    return NextResponse.json({
      success: true,
      data: filteredData,
      cached: false,
      total: data.total_count,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("API Error:", error)
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Internal server error",
        timestamp: new Date().toISOString(),
      },
      { status: 500 },
    )
  }
}

function filterRepositories(repositories, filters) {
  let filtered = [...repositories]

  if (filters.language && filters.language !== "all") {
    filtered = filtered.filter((repo) => repo.language?.toLowerCase() === filters.language.toLowerCase())
  }

  if (filters.minStars) {
    const minStarsNum = Number.parseInt(filters.minStars)
    filtered = filtered.filter((repo) => repo.stargazers_count >= minStarsNum)
  }

  if (filters.search) {
    const searchLower = filters.search.toLowerCase()
    filtered = filtered.filter(
      (repo) => repo.name?.toLowerCase().includes(searchLower) || repo.description?.toLowerCase().includes(searchLower),
    )
  }

  return filtered
}
