'use client'

export default function ProductCard({ product, addToCart }) {
  const out = product.stock === 0

  return (
    <div className="bg-white p-4 rounded shadow flex flex-col justify-between">
      <div>
        <h2 className="font-semibold text-blue-700 text-lg">{product.name}</h2>
        <p className="text-sm text-gray-500">{product.category}</p>
        <p className="text-lg font-bold">${product.price}</p>
        <p className={out ? 'text-red-500' : 'text-green-600'}>
          {out ? 'Out of stock' : `In stock: ${product.stock}`}
        </p>
      </div>
      <button
        onClick={() => addToCart(product.id)}
        disabled={out}
        className={`mt-3 rounded py-2 ${
          out
            ? 'bg-gray-300 text-gray-600'
            : 'bg-blue-600 text-white hover:bg-blue-700'
        }`}
      >
        {out ? 'Unavailable' : 'Add to Cart'}
      </button>
    </div>
  )
}
