import React, { useState } from 'react';

const Login = () => {
  
  const[currentstate , setcurrentstate] = useState('Sign Up');

  const onsubmithandler = async (e) => {
    e.preventDefault();
  }



  return (
    <form onSubmit={onsubmithandler} className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto  mt-14 gap-4 text-gray-800 '>
      
      <div className='inline-flex items-center gap-2 mb-2 mt-10'>
     <p className='prata-regular text-3xl'>{currentstate}</p>
     <hr className='border-none h-0.5 w-8 bg-gray-800' />
      </div>
     {currentstate === 'Login' ? '' :<input type="text" className='w-full py-2 border border-gray-800' placeholder='Enter your name'  required/>} 
      <input type="email" className='w-full py-2 border border-gray-800' placeholder='Enter your e-mail'  required/>
      <input type="password" className='w-full py-2 border border-gray-800' placeholder='Enter your password' required />
      <div className='w-full flex justify-between text-sm -mt-2'> 
            <p className='cursor-pointer'>Forgot your password?</p>
            {
              currentstate === 'Login'
              ? <p onClick={()=>setcurrentstate('Sign Up')} className='cursor-pointer'>Create account</p>
              : <p onClick={()=>setcurrentstate('Login')} className='cursor-pointer'>Login here </p>
            }
      </div>
      <button className='bg-black text-white font-light px-8 py-2 mt-4'>{currentstate === 'Login' ? 'Sign In' : 'Sign Up'}</button>
     </form>
  )
}

export default Login
