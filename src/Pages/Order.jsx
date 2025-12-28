import React from 'react'
import { useNavigate } from 'react-router-dom'

const Order = ({ order }) => {

  const navigate = useNavigate()
  return (
    <div className='container mx-auto py-8 px-4 md:px-16 lg:px-24'>
      {/* greetings session */}
      <h2 className='text-2xl font-semibold mb-4'>Thankyou for your order</h2>
      <p>Your order has been placed successfully you will receive an email conformation shortly </p>

      {/* orders details for order-confirmation */}
      <div className='mt-6 p-4 border rounded-lg bg-gray-100'>
        <h3 className='text-lg font-semibold mb-2'>Order Summary</h3>
        <p>Order number: {order.orderNumber}</p>

        <div className='mt-4'>
          <h2 className='text-md font-semibold mb-3'>Shipping Information</h2>
          <p>{order.shippinInformation.address}</p>
          <p>{order.shippinInformation.city}</p>
          <p>{order.shippinInformation.zip}</p>
        </div>

        <div className='mt-4'>
          <h3 className='text-md font-semibold mb-2'>Products Ordered</h3>
          {order.products.map(product => (
            <div key={product.id} className='flex justify-between mt-2'>
              <p>{product.name} x{product.quantity}</p>
              <p>${(product.price * product.quantity).toFixed(2)}</p>
            </div>
          ))}
        </div>
        
        <div className='mt-4 flex justify-between'>
          <span className='font-bold'>Total Price:</span>
          <span className='font-bold'>${order.totalPrice.toFixed(2)}</span>
        </div>

        {/* tracking order & countinue shopping buttons */}
        <div className='mt-6'>
          <button className='bg-green-500 text-white py-2 px-4 hover:bg-green-600'>
            Track Order
          </button>
          <button className='ml-4 bg-red-600 text-white py-2 px-4 hover:bg-red-800'
            onClick={() => navigate('/')}>
            Countinue Shopping
          </button>
        </div>
      </div>
    </div>
  )
}

export default Order
