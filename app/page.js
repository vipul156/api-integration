import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Database, Users, TrendingUp, Zap } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
            <TrendingUp className="w-4 h-4" />
            GLOBAL TREND API Integration
          </div>
          <h1 className="text-5xl font-bold mb-4 text-slate-900">GitHub API Explorer</h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-8">
            Discover trending repositories and explore developer profiles with our powerful GitHub integration
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button asChild size="lg" className="gap-2">
              <Link href="/repositories">
                <Database className="w-5 h-5" />
                Browse Repositories
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="gap-2 bg-transparent">
              <Link href="/users">
                <Users className="w-5 h-5" />
                Explore Users
              </Link>
            </Button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <Card>
            <CardHeader>
              <Zap className="w-10 h-10 text-blue-600 mb-2" />
              <CardTitle>Fast & Cached</CardTitle>
              <CardDescription>In-memory caching with 5-minute TTL for optimal performance</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                Experience lightning-fast data retrieval with our intelligent caching system
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Database className="w-10 h-10 text-green-600 mb-2" />
              <CardTitle>Advanced Filtering</CardTitle>
              <CardDescription>Search by language, stars, and popularity</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                Find exactly what you're looking for with powerful filtering options
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Users className="w-10 h-10 text-purple-600 mb-2" />
              <CardTitle>Rich Data</CardTitle>
              <CardDescription>Detailed repository and user information</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">
                Access comprehensive data including stats, descriptions, and more
              </p>
            </CardContent>
          </Card>
        </div>

        {/* API Endpoints Info */}
        <div className="mt-16 max-w-3xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Available API Endpoints</CardTitle>
              <CardDescription>RESTful API endpoints for programmatic access</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-slate-50 p-4 rounded-lg">
                <code className="text-sm font-mono text-slate-800">
                  GET /api/repositories?language=javascript&minStars=1000
                </code>
                <p className="text-sm text-slate-600 mt-2">Fetch repositories with optional filtering</p>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg">
                <code className="text-sm font-mono text-slate-800">GET /api/users?minRepos=10&minFollowers=100</code>
                <p className="text-sm text-slate-600 mt-2">Search users with customizable criteria</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
