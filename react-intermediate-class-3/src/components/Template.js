import React from 'react'
import frameImage from '../assests/frame.png'
import LoginForm from './LoginForm'
import SignUpForm from './SignUpForm'
import {FcGoogle} from 'react-icons/fc'


const Template = ({title,desc1,desc2,image,formtype,setIsLoggedIn}) => {
  return (
    <div className='flex justify-between w-11/12 max-w-[1160px] py-12 mx-auto gap-x-12 gap-y-0'>

       <div className='w-max-[450px] w-11/12'>
          
          <h2 className='text-richblack-5 font-semibold text-[1.875rem] leading-[2.275rem]'>{title}</h2>

          <p className='text-[1.125rem] leading-[1.625rem] mt-4'>
            <span className='bg-richblack-100'>{desc1}</span>
            <span className='bg-blue italic'>{desc2}</span>
          </p>

          {formtype === 'signup' ? (<SignUpForm setIsLoggedIn={setIsLoggedIn}/>):(<LoginForm setIsLoggedIn={setIsLoggedIn}/>)}
          
          <div className='flex w-full items-center my-4 gap-x-2'>
              <div className='w-full h-[1px] bg-richblack-700'></div>
              <div className='bg-richblack-700 font-medium leading-[1.375rem]'>OR</div>
              <div className='w-full  h-[1px] bg-richblack-700'></div>
          </div>

          <button className='w-full flex justify-center items-center rounded-[8px] font-medium text-richblack-100 border border-richblack-700 px-[12px] py-[8px] gap-x-2 mt-6'>
            <FcGoogle />
            Sign in with Google</button>
       </div>

       <div className='relative w-11/12 max-w-[450px]'>
          <img src={frameImage} alt='Frame Image' width={558} height={504} loading='lazy' />
          <img src={image} alt='Some Image' width={558} height={490} loading='lazy' className='absolute -top-4 right-4' />
       </div>

    </div>
  )
}

export default Template