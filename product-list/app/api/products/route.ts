import { NextResponse } from "next/server"

let products = [
    { id: 1, name: 'Laptop', price: 1200 },
    { id: 2, name: 'Phone', price: 800 }
]

export async function GET() {
    return NextResponse.json(products)
}

export async function POST(req: Request) {
    const newProduct = await req.json()
    newProduct.id = Date.now()
    products.push(newProduct)
    return NextResponse.json(newProduct)
}