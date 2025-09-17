// src/CartPage.jsx
import React, { useState } from 'react';

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Apple Watch",
      image: "",
      price: 1299,
      qty: 1,
    },
    {
      id: 2,
      name: 'Bag',
      image: "",
      price: 999,
      qty: 1,
    },

    // Add more items if needed
  ]);

  const handleQuantityChange = (id, newQty) => {
    if (newQty < 1) return;
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, qty: newQty } : item
      )
    );
  };

  const handleRemove = id => {
    setCartItems(prev =>
      prev.filter(item => item.id !== id)
    );
  };

  const totalQty = cartItems.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.qty * item.price, 0);

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-16 mt-8">
      <div className="max-w-5xl mx-auto bg-white shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Shopping Cart</h2>

        {cartItems.length === 0 ? (
          <div className="text-center text-gray-500 py-20">
            <p>Your cart is empty.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Items List */}
            <div className="lg:col-span-2 space-y-6">
              {cartItems.map(item => (
                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row items-center sm:items-start border-b pb-4"
                >
                  <div className="w-full sm:w-1/4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="object-cover w-full h-32 rounded-md"
                    />
                  </div>
                  <div className="w-full sm:w-3/4 sm:pl-6 flex flex-col justify-between mt-4 sm:mt-0">
                    <div>
                      <h3 className="text-lg font-medium text-gray-800">{item.name}</h3>
                      <p className="text-gray-600 mt-2">₹{item.price.toLocaleString()}</p>
                    </div>
                    <div className="mt-4 flex items-center space-x-4">
                      <button
                        onClick={() => handleQuantityChange(item.id, item.qty - 1)}
                        className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-200 disabled:opacity-50"
                        disabled={item.qty <= 1}
                      >
                        −
                      </button>
                      <span className="px-3 py-1 border border-gray-300 rounded">{item.qty}</span>
                      <button
                        onClick={() => handleQuantityChange(item.id, item.qty + 1)}
                        className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-200"
                      >
                        +
                      </button>

                      <button
                        onClick={() => handleRemove(item.id)}
                        className="ml-auto text-red-500 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary Section */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 p-6 rounded-lg shadow-inner">
                <h4 className="text-xl font-semibold mb-4">Price Details</h4>
                <div className="space-y-2 text-gray-700">
                  <div className="flex justify-between">
                    <span>Items ({totalQty})</span>
                    <span>₹{totalPrice.toLocaleString()}</span>
                  </div>
                  {/* Optionally add delivery, discount rows here */}
                </div>
                <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between font-semibold text-lg text-gray-900">
                  <span>Total Amount</span>
                  <span>₹{totalPrice.toLocaleString()}</span>
                </div>
                <button
                  className="mt-6 w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 rounded-md transition duration-200"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Cart;
