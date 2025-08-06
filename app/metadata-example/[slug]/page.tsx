import { Metadata } from "next";


const dummyData = {
    "1" : {
        title : "One",
        description : "This is the first example of metadata usage.",
    },
    "2" : {
        title : "Two",
        description : "This is the second example of metadata usage.",
    }
}

export async function generateMetadata({params} :  
    {params: Promise<{slug: string}>}
) : Promise<Metadata> {
    const {slug} = await params;
    const data = dummyData[slug as keyof typeof dummyData];
    
    return {
        title: data.title,
        description: data.description,
    }
}

export default async function DynamicMetadataExample({params} : 
    {params: Promise<{slug: string}>}
) {
    const {slug} = await params;
    const data = dummyData[slug as keyof typeof dummyData]
  return (
    <div>
      <h1 className="text-2xl font-bold">Dynamic Metadata Example {data.title}</h1>
      <p className="text-lg text-gray-500">This page demonstrates dynamic metadata in Next.js.</p>
    </div>
  )
}