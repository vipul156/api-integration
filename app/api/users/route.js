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
    const minRepos = searchParams.get("minRepos")
    const minFollowers = searchParams.get("minFollowers")
    const search = searchParams.get("search")

    // Check cache
    if (cache.data && cache.timestamp && Date.now() - cache.timestamp < cache.ttl) {
      const filteredData = filterUsers(cache.data, { minRepos, minFollowers, search })
      return NextResponse.json({
        success: true,
        data: filteredData,
        cached: true,
        timestamp: new Date().toISOString(),
      })
    }

    // Build GitHub API query
    let query = "type:user followers:>100"
    if (search) {
      query += ` ${search} in:login,name`
    }
    if (minFollowers) {
      query += ` followers:>${minFollowers}`
    }
    if (minRepos) {
      query += ` repos:>${minRepos}`
    }

    // Fetch from GitHub API
    const response = await fetch(
      `https://api.github.com/search/users?q=${encodeURIComponent(query)}&sort=followers&order=desc&per_page=30`,
      {
        headers: {
          Accept: "application/vnd.github.v3+json",
          "User-Agent": "API-Integration-App",
        },
        next: { revalidate: 300 },
      },
    )

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(errorData.message || "Failed to fetch users")
    }

    const data = await response.json()

    // Fetch detailed user info for each user
    const usersWithDetails = await Promise.all(
      (data.items || []).slice(0, 30).map(async (user) => {
        try {
          const detailResponse = await fetch(user.url, {
            headers: {
              Accept: "application/vnd.github.v3+json",
              "User-Agent": "API-Integration-App",
            },
          })
          if (detailResponse.ok) {
            return await detailResponse.json()
          }
          return user
        } catch {
          return user
        }
      }),
    )

    // Update cache
    cache.data = usersWithDetails
    cache.timestamp = Date.now()

    // Apply filters
    const filteredData = filterUsers(cache.data, { minRepos, minFollowers, search })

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

function filterUsers(users, filters) {
  let filtered = [...users]

  if (filters.minRepos) {
    const minReposNum = Number.parseInt(filters.minRepos)
    filtered = filtered.filter((user) => (user.public_repos || 0) >= minReposNum)
  }

  if (filters.minFollowers) {
    const minFollowersNum = Number.parseInt(filters.minFollowers)
    filtered = filtered.filter((user) => (user.followers || 0) >= minFollowersNum)
  }

  if (filters.search) {
    const searchLower = filters.search.toLowerCase()
    filtered = filtered.filter(
      (user) => user.login?.toLowerCase().includes(searchLower) || user.name?.toLowerCase().includes(searchLower),
    )
  }

  return filtered
}
