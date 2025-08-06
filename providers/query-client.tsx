'use client'

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { useState } from "react";


export default function ClientProvider(
    {children} : {
        children: React.ReactNode;
    }
){
    const [queryClient] = useState(
        ()  => new QueryClient({
            defaultOptions :{
                queries : {
                    // cache data for 5 minutes by default
                    staleTime : 5 * 60 * 1000,
                    gcTime : 10 * 60 * 1000, // garbage collect after 10 minutes

                }
            }
        })
    )

    return <QueryClientProvider client={queryClient}>
            {children}
            <ReactQueryDevtools initialIsOpen={false} />
         </QueryClientProvider>
}