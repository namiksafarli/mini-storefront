'use client'

export default function StatusMessage({ loading, error, count }) {
  if (loading) return <p className="mb-4 text-gray-600">Loading items...</p>
  if (error) return <p className="mb-4 text-red-600">{error}</p>
  if (count === 0) return <p className="mb-4 text-yellow-600">No results found</p>
  return null
}
