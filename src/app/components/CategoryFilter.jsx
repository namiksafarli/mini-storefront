'use client'

export default function CategoryFilter({ categories, selected, setSelected }) {
  return (
    <div>
      <label className="block text-sm text-gray-600 mb-1">Category</label>
      <select
        value={selected}
        onChange={e => setSelected(e.target.value)}
        className="border rounded px-3 py-2 bg-white"
      >
        {categories.map(c => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </div>
  )
}
