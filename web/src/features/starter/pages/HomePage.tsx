import { Link } from 'react-router-dom'
import { Button } from '@/shared/components/ui/button'

export default function HomePage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight">CampusCommons Starter</h1>
      <p className="text-muted-foreground max-w-2xl">
        A fork-ready campus product starter for student builders. Launch listings first, then layer optional modules
        like chat and forums when your campus grows.
      </p>
      <div className="flex gap-3">
        <Button asChild>
          <Link to="/listings">Browse Listings</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/listings/new">Create Listing</Link>
        </Button>
      </div>
    </div>
  )
}
