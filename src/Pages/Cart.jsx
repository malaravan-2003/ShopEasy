import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FaTrashAlt } from 'react-icons/fa';
import EmptyCart from '../assets/Images/emptycart.webp';
import Modal from '../components/Modal';
import ChangeAddress from '../components/ChangeAddress'
import { decreaseQuantity, increaseQuantity, removeFromCart } from '../redux/cartSlice';
import {useNavigate} from 'react-router-dom'
const Cart = () => {
  const cart = useSelector(state => state.cart);
  const [address, setAddress] = useState('main street, 0012');
  const [isModalOpen, setIsModlOpen] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  return (
    <div className="mx-auto py-8 min-h-96 px-4 md:px-16 lg:px-24">
      {cart.products.length > 0 ? (
        <>
          <h3 className="text-2xl font-semibold mb-6">SHOPPING CART</h3>

          {/* GRID LAYOUT */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

            {/* LEFT SIDE – TABLE (3/4) */}
            <div className="md:col-span-3 overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b text-left text-sm font-bold">
                    <th className="py-3">PRODUCT</th>
                    <th className="py-3">PRICE</th>
                    <th className="py-3 text-center">QUANTITY</th>
                    <th className="py-3">SUBTOTAL</th>
                    <th className="py-3 text-center">REMOVE</th>
                  </tr>
                </thead>

                <tbody>
                  {cart.products.map(product => (
                    <tr key={product.id} className="border-b text-sm">
                      <td className="py-4">
                        <div className="flex items-center gap-4">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-16 h-16 object-contain rounded"
                          />
                          <p className="font-semibold">{product.name}</p>
                        </div>
                      </td>

                      <td className="py-4">${product.price}</td>

                      <td className="py-4">
                        <div className="flex items-center justify-center border w-fit mx-auto">
                          <button
                            className="px-3 text-xl font-bold border-r"
                            disabled={product.quantity === 1}
                            onClick={() => dispatch(decreaseQuantity(product.id))}>-</button>
                          <span className="px-3">{product.quantity}</span>
                          <button
                            className="px-3 text-xl font-bold border-l"
                            onClick={() => dispatch(increaseQuantity(product.id))}>+</button>
                        </div>
                      </td>

                      <td className="py-4">
                        ${(product.quantity * product.price).toFixed(2)}
                      </td>

                      <td className="py-4 text-center">
                        <button
                          className="text-red-500 hover:text-red-700"
                          onClick={() => dispatch(removeFromCart(product.id))}>
                          <FaTrashAlt />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* RIGHT SIDE – CART TOTAL (1/4) */}
            <div className="md:col-span-1 border p-6 rounded-md shadow-sm h-fit">
              <h3 className="text-lg font-semibold mb-4">CART TOTAL</h3>

              <div className="flex justify-between mb-3 text-sm">
                <span>Total Items</span>
                <span>{cart.totalQuantity}</span>
              </div>

              <div className="mb-4 text-sm">
                <p className="font-semibold">Shipping</p>
                <p className="text-gray-600">Shipping to:</p>
                <p className="text-gray-800">{address}</p>
                <button
                  className="text-red-500 text-xs mt-1"
                  onClick={() => setIsModlOpen(true)}>
                  Change address
                </button>
              </div>

              <div className="flex justify-between font-bold mb-4">
                <span>Total Price</span>
                <span>${cart.totalPrice.toFixed(2)}</span>
              </div>

              <button 
              className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700"
              onClick={() => navigate('/checkout')}>
                Proceed to checkout
              </button>
            </div>
            <Modal
              isModalOpen={isModalOpen}
              setIsModlOpen={setIsModlOpen} >
              <ChangeAddress setAddress={setAddress} setIsModlOpen={setIsModlOpen} />
            </Modal>
          </div>
        </>
      ) : (
        <div className="flex justify-center">
          <img src={EmptyCart} alt="Empty Cart" className="h-96" />
        </div>
      )}
    </div>
  );
};

export default Cart;
