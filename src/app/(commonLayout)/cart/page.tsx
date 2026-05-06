"use client"

import React, { useState } from "react"
import Link from "next/link"
import { useCart } from "@/context/CartContext"
import Image from "next/image"

export default function CartPage() {
    const [showAddress, setShowAddress] = useState(false)
    const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart()

    const shippingFee = 0
    const taxRate = 0.02
    const taxAmount = totalPrice * taxRate
    const finalTotal = totalPrice + shippingFee + taxAmount

    return (
        <div className="flex flex-col md:flex-row py-16 container mx-auto w-full px-4 pt-32 gap-10 justify-center">
            <div className='flex-1 max-w-4xl'>
                <h1 className="text-3xl font-medium mb-6">
                    Shopping Cart <span className="text-sm text-indigo-500">{totalItems} Items</span>
                </h1>

                <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden mb-8">
                    <div className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 text-xs font-bold uppercase tracking-widest p-6 border-b border-gray-100 bg-gray-50/50">
                        <p className="text-left">Product Details</p>
                        <p className="text-center">Subtotal</p>
                        <p className="text-center">Action</p>
                    </div>

                    <div className="divide-y divide-gray-50">
                        {cart.length === 0 ? (
                            <div className="py-20 text-center text-gray-500 bg-white">
                                <p className="text-lg mb-4">Your cart is empty.</p>
                                <Link href="/shop" className="text-indigo-500 font-medium hover:underline">Go to Shop</Link>
                            </div>
                        ) : (
                            cart.map((product, index) => (
                                <div key={index} className="grid grid-cols-[2fr_1fr_1fr] text-gray-500 items-center text-sm md:text-base font-medium p-6 bg-white hover:bg-gray-50/30 transition-colors">
                                    <div className="flex items-center md:gap-6 gap-3">
                                        <div className="cursor-pointer w-20 h-20 md:w-24 md:h-24 flex items-center justify-center border border-gray-200 rounded-xl overflow-hidden bg-white shrink-0 shadow-sm">
                                            <Image 
                                                width={100} 
                                                height={100} 
                                                className="max-w-full h-full object-contain p-2" 
                                                src={product.image || "/bb.png"} 
                                                alt={product.title} 
                                            />
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-900 line-clamp-1">{product.title}</p>
                                            <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
                                                <span>Qty:</span>
                                                <select 
                                                    value={product.quantity}
                                                    onChange={(e) => updateQuantity(product.id, parseInt(e.target.value))}
                                                    className="outline-none bg-gray-100 rounded px-2 py-0.5 font-bold text-indigo-600 focus:ring-1 focus:ring-indigo-500"
                                                >
                                                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => (
                                                        <option key={n} value={n}>{n}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-center text-gray-900 font-black">{product.price * product.quantity} TK</p>
                                    <button 
                                        onClick={() => removeFromCart(product.id)}
                                        className="cursor-pointer mx-auto hover:scale-110 transition-transform p-2 bg-red-50 text-red-500 rounded-full"
                                    >
                                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="m12.5 7.5-5 5m0-5 5 5m5.833-2.5a8.333 8.333 0 1 1-16.667 0 8.333 8.333 0 0 1 16.667 0" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </button>
                                </div>)
                            )
                        )}
                    </div>
                </div>

                <Link href="/shop">
                    <button className="group cursor-pointer flex items-center mt-8 gap-2 text-indigo-500 font-medium hover:underline">
                        <svg width="15" height="11" viewBox="0 0 15 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M14.09 5.5H1M6.143 10 1 5.5 6.143 1" stroke="#615fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Continue Shopping
                    </button>
                </Link>

            </div>

            <div className="max-w-[460px] w-full bg-white p-6 md:p-8 max-md:mt-16 border border-gray-200 rounded-2xl shadow-sm h-fit sticky top-24">
                <h2 className="text-xl md:text-2xl font-bold text-gray-900">Order Summary</h2>
                <hr className="border-gray-100 my-6" />

                <div className="mb-6">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Delivery Address</p>
                    <div className="relative flex justify-between items-start mt-3">
                        <p className="text-gray-600 text-sm">No address found</p>
                        <button onClick={() => setShowAddress(!showAddress)} className="text-indigo-500 text-sm font-bold hover:underline cursor-pointer">
                            Change
                        </button>
                        {showAddress && (
                            <div className="absolute top-10 left-0 py-2 bg-white border border-gray-200 shadow-xl rounded-xl text-sm w-full z-10">
                                <p onClick={() => setShowAddress(false)} className="text-gray-600 p-3 hover:bg-gray-50 cursor-pointer">
                                    Dhaka, Bangladesh
                                </p>
                                <p onClick={() => setShowAddress(false)} className="text-indigo-500 text-center font-bold cursor-pointer p-3 hover:bg-indigo-50 border-t border-gray-50">
                                    + Add new address
                                </p>
                            </div>
                        )}
                    </div>

                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-8">Payment Method</p>

                    <select className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 mt-3 outline-none text-sm font-medium focus:ring-2 focus:ring-indigo-500/20">
                        <option value="COD">Cash On Delivery</option>
                        <option value="Online">Online Payment</option>
                    </select>
                </div>

                <hr className="border-gray-100" />

                <div className="text-gray-600 mt-6 space-y-3 text-sm">
                    <p className="flex justify-between">
                        <span>Subtotal</span><span className="font-bold text-gray-900">{totalPrice} TK</span>
                    </p>
                    <p className="flex justify-between">
                        <span>Shipping Fee</span><span className="text-green-600 font-bold">{shippingFee === 0 ? "Free" : `${shippingFee} TK`}</span>
                    </p>
                    <p className="flex justify-between">
                        <span>Tax (2%)</span><span className="font-bold text-gray-900">{taxAmount.toFixed(2)} TK</span>
                    </p>
                    <div className="flex justify-between text-lg font-black text-gray-900 mt-6 pt-6 border-t border-gray-100">
                        <span>Total Amount:</span><span>{finalTotal.toFixed(2)} TK</span>
                    </div>
                </div>

                <button className="w-full py-4 mt-8 cursor-pointer bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20 active:scale-95">
                    Place Order
                </button>
            </div>
        </div>
    )
}
