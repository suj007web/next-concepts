 import React from 'react'
 
 const OptionalProductFilter = async({params } : {
     params : Promise<{slug? : string[]}>
 }) => {
 
     const {slug} = await params;
     console.log("Product filter slug:", slug);
   return (
     <div>
       
     </div>
   )
 }
 
 export default OptionalProductFilter
 