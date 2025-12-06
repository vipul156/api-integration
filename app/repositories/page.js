import RepositoriesClient from "@/components/repositories-client"

export const metadata = {
  title: "Repositories - GitHub API Explorer",
  description: "Browse and search GitHub repositories",
}

export default function RepositoriesPage() {
  return <RepositoriesClient />
}
