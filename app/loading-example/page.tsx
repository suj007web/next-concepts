import React from 'react'

async function getData(){
    await new Promise((resolve) => setTimeout(resolve, 2000));

    return {
        message: "Loading complete!"
    }
}

const LoadingExample = async() => {
    const data = await getData();
  return (
    <div className='flex items-center justify-center h-screen'>
      <h1>Loading Example</h1>
        <p className='text-lg text-gray-500'>{data.message}</p>
    </div>
  )
}

export default LoadingExample
