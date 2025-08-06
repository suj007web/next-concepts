import React from 'react'

const ProductDetails = async({params} : {params : Promise<{slug : string}>}) => {
    const {slug} = await params;
    console.log("Product slug:", slug);
    return (
    <div>
      <h1>Product Details Page</h1>
      <p>This is where you can view details about a specific product.</p>
    </div>
  )
}

export default ProductDetails
