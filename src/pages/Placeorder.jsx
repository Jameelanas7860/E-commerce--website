import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import CartTotal from '../components/Carttotal/CartTotal'
import Title from '../components/Title/Title'
import { ShopContext } from '../context/ShopContext'

const Placeorder = () => {
 
     const [method , setmethod] = useState('COD');
     const {navigate} = useContext(ShopContext);


  return (
    <div className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh]  border-t'>
      <div className='flex flex-col gap-4 w-full sm:max-w-120'>
        
        <div className='text-xl sm:text-2xl my-3'> 
         <Title text1={"DELIVERY"} text2={"INFORMATION"} />
        </div>
        <div className='flex gap-3'>
          <input type="text" placeholder='First Name' className=' border border-gray-300  rounded py-1.5 px-3.5 w-full' />
          <input type="text" placeholder='Last Name' className=' border border-gray-300  rounded py-1.5 px-3.5 w-full' />
        </div>
        <input type="email" placeholder='Enter your E-mail' className=' border border-gray-300  rounded py-1.5 px-3.5 w-full' />
        <input type="text" placeholder='Street' className=' border border-gray-300  rounded py-1.5 px-3.5 w-full' />
        <div className='flex gap-3'>
          <input type="text" placeholder='City' className=' border border-gray-300  rounded py-1.5 px-3.5 w-full' />
          <input type="text" placeholder='State' className=' border border-gray-300  rounded py-1.5 px-3.5 w-full' />
        </div>
        <div className='flex gap-3'>
          <input type="number" placeholder='Zipcode' className=' border border-gray-300  rounded py-1.5 px-3.5 w-full' />
          <input type="text" placeholder='Country' className=' border border-gray-300  rounded py-1.5 px-3.5 w-full' />
        </div>
        <input type="number" placeholder='Phone Number' className=' border border-gray-300  rounded py-1.5 px-3.5 w-full' />
      </div>
      {/* right side */}
        <div className='mt-8'> 
         <div className='mt-8 min-w-80'>
         <CartTotal/> 
         </div>

         <div className='mt-12'>
          <Title text1={"PAYMENT"} text2={"METHOD"} />
          {/* payment methods */}
          <div className='flex gap-3 flex-col lg:flex-row'>

            <div onClick={() => setmethod('stripe')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'> 
                 <p className={`min-w-3.5 h-3.5 rounded-full ${method === 'stripe'? 'bg-green-400' : ''}`}></p>
                 <img className='h-5 mx-4' src={assets.stripe_logo} alt="" />
            </div>
            <div onClick={() => setmethod('razorpay')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'> 
                 <p className={`min-w-3.5 h-3.5 rounded-full ${method === 'razorpay'? 'bg-green-400' : ''}`}></p>
                 <img className='h-5 mx-4' src={assets.razorpay_logo} alt="" />
            </div> 
            <div onClick={() => setmethod('COD')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'> 
                 <p className={`min-w-3.5 h-3.5 rounded-full ${method === 'COD'? 'bg-green-400' : ''}`}></p>
                 <p className='text-gray-700 text-sm font-medium mx-4'> CASH ON DELIVERY</p>
            </div>
         </div>
         <div className='w-full text-end mt-8'>
            <button onClick={() => navigate('/Order')} className='bg-black text-white text-xs px-10 py-4 cursor-pointer'  >PLACE ORDER</button>
         </div>
         </div>
        </div>
    </div>
  )
}

export default Placeorder
