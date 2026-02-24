import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { apiClient } from '@/features/marketplace/api/api'
import { Button } from '@/shared/components/ui/button'
import { Input } from '@/shared/components/ui/input'
import { Label } from '@/shared/components/ui/label'

interface ListingEditorPageProps {
  mode: 'create' | 'edit'
}

export default function ListingEditorPage({ mode }: ListingEditorPageProps) {
  const navigate = useNavigate()
  const { id } = useParams()

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('General')
  const [price, setPrice] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const pageTitle = useMemo(() => (mode === 'create' ? 'Create Listing' : 'Edit Listing'), [mode])

  useEffect(() => {
    if (mode !== 'edit' || !id) return
    setBusy(true)
    apiClient
      .getListing(id)
      .then((listing) => {
        setTitle(listing.title)
        setDescription(listing.description || '')
        setCategory(listing.category || 'General')
        setPrice(String(listing.price))
        setImageUrl(listing.imageUrl || '')
      })
      .catch((e: Error) => setError(e.message))
      .finally(() => setBusy(false))
  }, [id, mode])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    const parsedPrice = Number(price)
    if (!title.trim() || Number.isNaN(parsedPrice) || parsedPrice <= 0) {
      setError('Title and valid price are required.')
      return
    }

    setBusy(true)
    try {
      const payload = {
        title: title.trim(),
        description: description.trim() || undefined,
        category: category.trim() || undefined,
        price: parsedPrice,
        imageUrl: imageUrl.trim() || undefined,
      }

      if (mode === 'create') {
        await apiClient.createListing(payload)
      } else if (id) {
        await apiClient.updateListing(id, payload)
      }

      navigate('/listings')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save listing')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="text-2xl font-semibold">{pageTitle}</h1>
      <form className="space-y-4" onSubmit={onSubmit}>
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Input id="description" value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="category">Category</Label>
            <Input id="category" value={category} onChange={(e) => setCategory(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="price">Price</Label>
            <Input id="price" type="number" min="0" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} />
          </div>
        </div>
        <div className="space-y-2">
          <Label htmlFor="imageUrl">Image URL (optional)</Label>
          <Input id="imageUrl" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />
        </div>

        {error ? <div className="text-sm text-destructive">{error}</div> : null}

        <div className="flex gap-2">
          <Button disabled={busy} type="submit">
            {busy ? 'Saving...' : 'Save Listing'}
          </Button>
          <Button type="button" variant="outline" disabled={busy} onClick={() => navigate('/listings')}>
            Cancel
          </Button>
        </div>
      </form>
    </div>
  )
}
