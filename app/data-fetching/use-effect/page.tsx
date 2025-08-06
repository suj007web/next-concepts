'use client'

import { useEffect, useState } from "react"

interface Prodcut{
    id: number;
    title: string;
    description: string;
    price: number;
}

interface ProductResponse{
    products: Prodcut[];
    total: number;
}

function UseEffectExample(){

    const [isLoading, setIsLoading] = useState(false)
    const [data, setData] = useState<Prodcut[]>([])

    async function fetchData() : Promise<void>{
        try{
        setIsLoading(true);
        const res = await fetch("https://dummyjson.com/products");
        const result = await res.json();

        if(result){
            setData(result?.products);
            console.log("Fetched data:", result.products);
        }
        }catch(e){
            console.log(e);
        }
        finally{
            setIsLoading(false);
        }
    }

    useEffect(()=>{
        fetchData()
    }, [])
    return (
        <div>
            {
                isLoading ? <div>Loading...</div> : (
                    <div>
                        <h1 className="text-2xl font-bold mb-4">Products</h1>
                        {
                            data?.map(product => (
                                <div key={product.id} className="border p-4 mb-2">
                                    <h2 className="text-xl font-semibold">{product.title}</h2>
                                    <p className="text-gray-600">{product.description}</p>
                                    <p className="text-gray-600">Price: ${product.price}</p>
                                </div>
                            ))
                        }
                    </div>
                )
            }
        </div>
    )
}

export default UseEffectExample