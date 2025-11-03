'use client'

export default function PriceFilter({ value, setValue }) {
  return (
    <div>
      <label className="block text-sm text-gray-600 mb-1">Max Price</label>
      <input
        type="number"
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder="No limit"
        className="border rounded px-3 py-2 w-32"
      />
    </div>
  )
}
