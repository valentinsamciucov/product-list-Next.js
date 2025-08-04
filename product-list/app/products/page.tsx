'use client'
import { useEffect, useState } from 'react'

type Product = {
  id: number
  name: string
  price: number
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [name, setName] = useState('')
  const [price, setPrice] = useState(0)

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(setProducts)
  }, [])

  async function handleAdd() {
    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, price })
    })
    const newProduct = await res.json()
    setProducts([...products, newProduct])
  }

  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Product List</h1>
      
      <ul className="mb-4">
        {products.map(p => (
          <li key={p.id}>{p.name} - ${p.price}</li>
        ))}
      </ul>

      <div className="flex gap-2">
        <input placeholder="Name" onChange={e => setName(e.target.value)} />
        <input type="number" placeholder="Price" onChange={e => setPrice(+e.target.value)} />
        <button onClick={handleAdd}>Add</button>
      </div>
    </div>
  )
}
