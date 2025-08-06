import React from 'react'

const Contact = () => {
  return (
    <div>
        <h1 className='text-3xl font-bold mb-4'>Contact Us</h1>
        <p className='text-lg text-gray-600 mb-4'>We would love to hear from you! Please fill out the form below to get in touch.</p>
      
        <form className='space-y-4'>
            <input type='text' placeholder='Your Name' className='w-full p-2 border rounded' />
            <input type='email' placeholder='Your Email' className='w-full p-2 border rounded' />
            <textarea placeholder='Your Message' className='w-full p-2 border rounded h-32'></textarea>
            <button type='submit' className='px-4 py-2 bg-blue-500 text-white rounded'>Send Message</button>
        </form>
    </div>
  )
}

export default Contact
