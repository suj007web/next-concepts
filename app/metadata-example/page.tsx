import { Metadata } from "next"
import Link from "next/link"


export const metadata : Metadata = {
    title : "Metadata Example",
    description : "This page demonstrates how to use metadata in Next.js applications.",
}

function MetaDataExample(){
    const examples = [
        {   
            id: 1,
            title: "Example 1",
            description: "This is the first example of metadata usage.",
            date: "2023-10-01"
        },
        {   
            id : 2,
            title: "Example 2",
            description: "This is the second example of metadata usage.",
            date: "2023-10-02"
        }
    ]
    return (
        <div>
            {
                examples.map((example, index) => (
                    <li key={example.id} className="border p-4 mb-2">
                        <Link href={`/metadata-example/${example.id}`} className="text-xl font-semibold">
                            {example.title}
                        </Link>
                    </li>
                ))
            }
        </div>
    )
}

export default MetaDataExample