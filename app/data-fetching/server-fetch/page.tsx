process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0'; 
// default -> fetch  -> cache responses automatically
//cache -> reload , no-store, force-cache
interface Prodcut{
    id:number;
    title : string;
    price : number;
    category : string;
}


interface ProductResponse{
    products : Prodcut[];
    total : number;
}

async function getProducts() : Promise<ProductResponse>{
    const response = await fetch("https://dummyjson.com/products", {
        // cache : 'no-store' // it will never cache the response, always fetch the latest data
        // cache : 'force-cache' // it will cache the response, but it will not fetch the latest data
        // cache : 'reload' // it will always fetch the latest data, no caching
        // cache : 'default' // it will cache the response, but it will not fetch
    })

    if(!response.ok){
        throw new Error("Failed to fetch products");
    }

    return response.json();

}

export default async function ServerSideFetchExample() {
    const products = await getProducts();
  return (
    <div>
      <h1>Server side fetch :</h1>
        <h3>{products?.total}</h3>
        {
            products?.products?.map(product => (
                <div key={product?.id} className="border p-4 mb-2">
                    <h2 className="text-xl font-semibold">{product?.title}</h2>
                    <p className="text-gray-600">Price: ${product?.price}</p>
                    <p className="text-gray-600">Category: {product?.category}</p>
                </div>
            ))
        }
    </div>
  )
}
