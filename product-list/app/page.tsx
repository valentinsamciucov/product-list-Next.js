import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold">Welcome</h1>
      <Link href="/products" className="underline text-blue-600">Go to Products</Link>
    </div>
  )
}
