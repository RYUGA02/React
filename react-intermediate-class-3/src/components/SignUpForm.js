import React from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {toast} from 'react-hot-toast'

const SignUpForm = ({setIsLoggedIn}) => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });


    const [showPassword,setShowPassword] = useState(false);
    const [confirmPass, setConfirmPass] = useState(false);
    const [accountType, setAccountType] = useState("student");

  function changeHandler(event) {
    setFormData((prevData) => ({
      ...prevData,
      [event.target.name]: event.target.value,
    }));
  }


   function submitHandler (event) {
     event.preventDefault();
     if(formData.password != formData.confirmPassword){
      toast.error("Password do not Match");
     }
     else {
       setIsLoggedIn(true);
       toast.success("Account Created!");
       navigate('/dashboard');
     } 

   }

  return (
    <div>
      <div className="flex bg-richblack-800 p-1 gap-x-1 my-6 rounded-full max-w-max ">
        <button className={`${accountType === "student" ? "bg-richblack-900 text-richblack-5 " : "bg-transparent text-richblack-200 py-2 px-5 rounded-full transition-all duration-200"}`} onClick={() => setAccountType("student")}>Student</button>
        <button  className={`${accountType === "instructor" ? "bg-richblack-900 text-richblack-5 " : "bg-transparent text-richblack-200 py-2 px-5 rounded-full transition-all duration-200"}`}  onClick={() => setAccountType("instructor")}>Instructor</button>
      </div>

      <form onSubmit={submitHandler}>
        <div className="flex justify-between mt-6">
          <label className='text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem] '>
            First name <sup className='text-pink-200'>*</sup>
            <input
              required
              className='bg-richblack-800 rounded-[0.5rem] text-richblack-5 w-full p-[12px] '
              type="text"
              placeholder="kush"
              name="firstName"
              value={formData.firstName}
              onChange={changeHandler}
            />
          </label>

          <label className='text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem] w-full'>
            Last name <sup className='text-pink-200'>*</sup>
            <input
              required
              className='bg-richblack-800 rounded-[0.5rem] text-richblack-5 w-full p-[12px] '
              type="text"
              placeholder="kumar singh "
              name="lastName"
              value={formData.lastName}
              onChange={changeHandler}
            />
          </label>
        </div>

      <div className="mt-6">  <label className='w-full text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem]'>
          Email Address <sup className='text-pink-200'>*</sup>
          <input
            required
            className='bg-richblack-800 rounded-[0.5rem] text-richblack-5 w-full p-[12px] '
            type="email"
            placeholder="kush932@gmail.com"
            name="email"
            value={formData.email}
            onChange={changeHandler}
          />
        </label>

      </div>

        <div className="flex justify-between mt-6">
          <label className='text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem] relative w-full'>
            Create Password <sup className='text-pink-200'>*</sup>
            <input
              required
              className='bg-richblack-800 rounded-[0.5rem] text-richblack-5 w-full p-[12px] '
              type={showPassword ? "text" : "password"}
              placeholder="kush932@gmail.com"
              name="password"
              value={formData.password}
              onChange={changeHandler}
            />
            <span className='absolute right-3 top-[38px] cursor-pointer' onClick={() => setShowPassword((prev) => !prev)}>
              {showPassword ? <AiOutlineEyeInvisible ontSize={24} fill='AFB2BF' /> : <AiOutlineEye ontSize={24} fill='AFB2BF' />}
            </span>
          </label>
      
          <label className='text-[0.875rem] text-richblack-5 mb-1 leading-[1.375rem]  relative w-full'>
            Confirm Password <sup className='text-pink-200'>*</sup>
             <br></br>
            <input
              required
              className='bg-richblack-800 rounded-[0.5rem] text-richblack-5 w-full p-[12px] absolute '
              type={confirmPass ? "text" : "password"}
              placeholder="kush932@gmail.com"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={changeHandler}
            />
            <span className='absolute right-3 top-[38px] cursor-pointer' onClick={() => setConfirmPass((prev) => !prev)}>
              {confirmPass ? <AiOutlineEyeInvisible ontSize={24} fill='AFB2BF'/> : <AiOutlineEye ontSize={24} fill='AFB2BF'/>}
            </span>
          </label>
          <br></br>
        </div>
           <div className='w-full'>
             <br></br>
            <button className='w-full bg-yellow-50 rounded-[8px] font-medium text-richblack-900 px-[12px] py-[8px] mt-6'>Create Account</button>
          </div>
      </form>
    </div>
  );
};

export default SignUpForm;
