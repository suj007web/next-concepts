import Link from 'next/link'
import React from 'react'

const Products = () => {
  const products = [
    {
    id : 1,
    name: "Product 1",
    price: 100,
  },
    {
    id : 2,
    name: "Product 2",
    price: 200,
  },
  {
    id : 3,
    name: "Product 3",
    price: 300,
  }
  ]
    return (
    <div>
        <h1 className='text-2xl font-bold mb-5'>Products</h1>
        <div>
            {
                products.map((product) => (
                    <div key={product.id} className="border p-4 mb-4">
                    <h2 className="text-xl">{product.name}</h2>
                    <p>Price: ${product.price}</p>
                    <Link href={`/products/${product.id}`} className="text-blue-500 hover:underline">
                        View Details
                        </Link>
                    </div>
                ))
            }
        </div>
    </div>
  )
}

export default Products
