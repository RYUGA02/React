import React from 'react'
import { useNavigate } from 'react-router-dom'



const Labs = () => {
    const navigate = useNavigate();

    function clickHandler ( ) {
    // Navigating to another Page using useNavigate Hook
    navigate("/support");
}

 function nextHandler () {
    navigate(+1);
 }

  function backHandler () {
    navigate(-1);
 }
  return (
    <div>
        <div>
            This is my Labs Page.
        </div>
        <button onClick={clickHandler}>Go To Support Page</button>
        <button onClick={backHandler}>Go back</button>
        <button onClick={nextHandler}>Next Page</button>
    </div>
  )
}

export default Labs