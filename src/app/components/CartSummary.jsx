'use client'

export default function CartSummary({ cart, dec, reset }) {
  const items = Object.values(cart)
  const total = items.reduce((s, x) => s + x.qty * x.product.price, 0)

  return (
    <div className="bg-white p-4 rounded shadow sticky top-4">
      <h2 className="font-semibold text-blue-700 mb-2">Your Cart</h2>
      {items.length === 0 && <p className="text-sm text-gray-500">Cart is empty</p>}
      {items.map(x => (
        <div key={x.product.id} className="flex justify-between items-center mb-2">
          <span className="text-sm">{x.product.name}</span>
          <div className="flex items-center gap-2">
            <span>{x.qty}</span>
            <button
              onClick={() => dec(x.product.id)}
              className="bg-gray-200 px-2 rounded"
            >
              -
            </button>
          </div>
        </div>
      ))}
      <p className="mt-3 text-sm font-medium">Total: ${total}</p>
      <button
        onClick={reset}
        disabled={items.length === 0}
        className={`mt-2 w-full py-2 rounded ${
          items.length === 0
            ? 'bg-gray-300'
            : 'bg-blue-600 text-white hover:bg-blue-700'
        }`}
      >
        Reset Cart
      </button>
    </div>
  )
}
