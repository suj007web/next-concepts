'use client'

import { useEffect } from "react";
import useSWR from "swr";

interface Product{
    id: number;
    title: string;
    description: string;
    price: number;
}

interface ProductResponse{
    products: Product[];
    total: number;
}

const fetcher = (url : string) => fetch(url).then(res => res.json());

function SWRExample(){


    const {data, error, isLoading, mutate} = useSWR<ProductResponse>("https://dummyjson.com/products", fetcher,{
            revalidateOnFocus : true,
            refreshInterval : 5000,
            errorRetryCount : 3
        })
            useEffect(()=>{
                console.log("SWR data:", data);
        console.log("SWR error:", error);
        console.log("SWR isLoading:", isLoading);
    }, [data, error, isLoading]);
        if(isLoading) return <div>Loading...</div>;

        function handleClick(){
            mutate()
        }
    return (
        <div>
              <div>
                <button
                onClick={handleClick}
                >Refresh</button>
                        <h1 className="text-2xl font-bold mb-4">Products</h1>
                        {
                            data?.products.map((product:Product )=> (
                                <div key={product.id} className="border p-4 mb-2">
                                    <h2 className="text-xl font-semibold">{product.title}</h2>
                                    <p className="text-gray-600">{product.description}</p>
                                    <p className="text-gray-600">Price: ${product.price}</p>
                                </div>
                            ))
                        }
                    </div>
        </div>
    )
}

export default SWRExample