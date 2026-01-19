import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
 const navigate = useNavigate();

 function clickHandler () {
    navigate("/");
 }

 function backHandler() {
    navigate(-1);
 }

 function nextHandler () {
    navigate(+1);
 }

  return (
    <div>
        <h4>This is About Page.</h4>

        <button onClick={clickHandler}>Go To Home Page.</button>

        <button onClick={backHandler}> Go Back</button>

        <button onClick={nextHandler}>Next Page</button>
    </div>
    
    
  )
}

export default About