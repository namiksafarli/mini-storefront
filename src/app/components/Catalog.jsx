'use client'

import { useState, useEffect, useMemo } from 'react'
import ProductList from './ProductList'
import CategoryFilter from './CategoryFilter'
import PriceFilter from './PriceFilter'
import CartSummary from './CartSummary'
import StatusMessage from './StatusMessage'

export default function Catalog() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [category, setCategory] = useState('all')
  const [maxPrice, setMaxPrice] = useState('')
  const [cart, setCart] = useState({})

  useEffect(() => {
    let active = true
    fetch('/api/products')
      .then(res => res.json())
      .then(data => {
        if (active) {
          setProducts(data)
          setLoading(false)
        }
      })
      .catch(() => {
        if (active) {
          setError('Failed to load merch')
          setLoading(false)
        }
      })
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (products.length === 0) return
    const id = setInterval(() => {
      setProducts(p =>
        p.map(x => {
          if (Math.random() < 0.3) {
            const n = Math.max(0, x.stock + (Math.random() < 0.5 ? -1 : 1))
            return { ...x, stock: n }
          }
          return x
        })
      )
    }, 7000)
    return () => clearInterval(id)
  }, [products])

  const categories = useMemo(() => {
    return ['all', ...new Set(products.map(p => p.category))]
  }, [products])

  const filtered = useMemo(() => {
    return products.filter(p => {
      const c = category === 'all' || p.category === category
      const pr = maxPrice === '' || p.price <= Number(maxPrice)
      return c && pr
    })
  }, [products, category, maxPrice])

  const addToCart = id => {
    const item = products.find(p => p.id === id)
    if (!item || item.stock === 0) return
    setCart(c => {
      const existing = c[id] || { product: item, qty: 0 }
      return { ...c, [id]: { ...existing, qty: existing.qty + 1 } }
    })
    setProducts(p =>
      p.map(x => (x.id === id ? { ...x, stock: x.stock - 1 } : x))
    )
  }

  const decFromCart = id => {
    setCart(c => {
      const copy = { ...c }
      if (!copy[id]) return c
      copy[id].qty -= 1
      if (copy[id].qty <= 0) delete copy[id]
      return copy
    })
    setProducts(p =>
      p.map(x => (x.id === id ? { ...x, stock: x.stock + 1 } : x))
    )
  }

  const resetCart = () => {
    setProducts(p =>
      p.map(x => {
        const item = cart[x.id]
        if (item) return { ...x, stock: x.stock + item.qty }
        return x
      })
    )
    setCart({})
  }

  return (
    <div className="grid md:grid-cols-[2fr_1fr] gap-8">
      <div>
        <div className="flex gap-4 mb-4">
          <CategoryFilter
            categories={categories}
            selected={category}
            setSelected={setCategory}
          />
          <PriceFilter value={maxPrice} setValue={setMaxPrice} />
        </div>
        <StatusMessage loading={loading} error={error} count={filtered.length} />
        {!loading && !error && filtered.length > 0 && (
          <ProductList products={filtered} addToCart={addToCart} />
        )}
      </div>
      <CartSummary cart={cart} dec={decFromCart} reset={resetCart} />
    </div>
  )
}
