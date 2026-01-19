import React from 'react'
import {AiOutlineEye , AiOutlineEyeInvisible} from 'react-icons/ai'
import {useState} from 'react'
import {Link, useNavigate } from 'react-router-dom'
import {toast} from 'react-hot-toast'


const LoginForm = ({setIsLoggedIn}) => {
 
     const [formData,setFormData] = useState({
        email:"", password:''
     })

     const navigate = useNavigate();


     const [showPassword,setShowPassword] = useState(false);
     

     function changeHandler (event) {
        
        setFormData( (prevData) => (
            {
                ...prevData , [event.target.name] : event.target.value
            }
        ))

     }

     function submitHandler (event) {
        event.preventDefault();
        setIsLoggedIn(true);
        toast.success("Logged In");
        navigate("/dashboard");
     }

  return (
    <div>
       <form onSubmit={submitHandler} className='flex flex-col w-full gap-y-4 mt-6'>
           
           <label className='text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem]'>
               <p>Email Address <sup className='text-pink-200'>*</sup></p>
               <input required className='bg-richblack-800 rounded-[0.5rem] text-richblack-5 w-full p-[12px] ' placeholder='Enter Your Email ID' value={formData.email} onChange={changeHandler} type='email' name='email'/>
           </label>

           <label className='text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem] relative'>
               <p>Password <sup  className='text-pink-200'>*</sup></p>
               <input required className='bg-richblack-800 rounded-[0.5rem] text-richblack-5 w-full p-[12px] ' placeholder='Enter Your Password' value={formData.password} onChange={changeHandler}
                 type={showPassword ? ("text") : ("password")} name='password' />

                 <span className='absolute right-3 top-[38px] cursor-pointer' onClick={() => setShowPassword((prev) => !prev)}>
                    {showPassword ? (<AiOutlineEyeInvisible fontSize={24} fill='AFB2BF' />) : (<AiOutlineEye fontSize={24} fill='AFB2BF' />)}
                 </span>
                 
                 <Link to='#'>
                   <p className='text-xs mt-1 text-blue-100 max-w-max ml-auto'>Forgot Password</p>
                 </Link>

           </label>

           <button className='bg-yellow-50 rounded-[8px] font-medium text-richblack-900 px-[12px] py-[8px] mt-6'>
               Sign In
           </button>
           
       </form>
    </div>
  )
}
export default LoginForm