async function getProducts(){
    const shouldError = Math.random() > 0.5;

    if(shouldError){
        throw new Error("Failed to fetch products");
    }

    return [
        { id: 1, name: "Product 1", price: 100 },
        { id: 2, name: "Product 2", price: 200 },
        { id: 3, name: "Product 3", price: 300 }
    ]
}

export default async function ErrorExample() {
    const products = await getProducts();
    return (
        <div className="p-4">
            <h1>Prodcuts</h1>
            {
                products.map(product => (
                    <div key={product.id} className="border p-4 mb-2">
                        <h2 className="text-xl font-semibold">{product.name}</h2>
                        <p className="text-gray-600">Price: ${product.price}</p>
                    </div>
                ))
            }
        </div>
    )
}