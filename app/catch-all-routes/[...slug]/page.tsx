import React from 'react'

const ProductFilter = async({params } : {
    params : Promise<{slug : string[]}>
}) => {

    const {slug} = await params;
    console.log("Product filter slug:", slug);
  return (
    <div>
      
    </div>
  )
}

export default ProductFilter
