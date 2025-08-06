'use client'

import { useQuery, useQueryClient } from "@tanstack/react-query";

interface Post{
    id : number;
    title : string;
    body : string;
}


interface PostResponse{
    posts : Post[];
    total : number;
}

function ReactQueryExample(){
    const queryClient = useQueryClient();
    const {data, isLoading, error, refetch} = useQuery<PostResponse>({
        queryKey: ['posts'],
        queryFn : async()=>{
            const response = await fetch("https://dummyjson.com/posts");
            if(!response.ok){
                throw new Error("Failed to fetch posts");
            }

            return response.json();
        },
        staleTime : 2 * 60 * 1000, // 2 minutes
    })

    if(isLoading) return <div>Loading...</div>;
    if(error) return <div>Error: {error.message}</div>;

    return (
        <div>
            <h1>React Query Example</h1>
            {
                data?.posts.map(post => (
                    <div key={post.id} className="border p-4 mb-2">
                        <h2 className="text-xl font-semibold">{post.title}</h2>
                        <p className="text-gray-600">{post.body}</p>
                    </div>
                ))
            }

        </div>
    )
}

export default ReactQueryExample