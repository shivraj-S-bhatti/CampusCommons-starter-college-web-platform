import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { apiClient, type Listing } from '@/features/marketplace/api/api'
import { Button } from '@/shared/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/shared/components/ui/card'

export default function ListingsPage() {
  const [listings, setListings] = useState<Listing[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    apiClient
      .getListings({ page: 0, size: 30 })
      .then((data) => setListings(data.content))
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div>Loading listings...</div>
  if (error) return <div className="text-destructive">Failed to load listings: {error}</div>

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Listings</h1>
        <Button asChild>
          <Link to="/listings/new">New Listing</Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {listings.map((listing) => (
          <Card key={listing.id}>
            <CardHeader>
              <CardTitle className="text-base">{listing.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="text-muted-foreground line-clamp-2">{listing.description || 'No description'}</div>
              <div className="font-medium">${Number(listing.price).toFixed(2)}</div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{listing.category || 'General'}</span>
                <Button variant="outline" size="sm" asChild>
                  <Link to={`/listings/${listing.id}/edit`}>Edit</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
