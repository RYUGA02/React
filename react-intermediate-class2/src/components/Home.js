import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
    const navigate = useNavigate();

    function clickHandler () {
        // Moving to Labs page using useNavigate() Hook.
        navigate("/labs");
    }

    function backHandler () {
        navigate(-1);
    }

    function nextHandler () {
    navigate(+1);
    }

  return (
    <div>
        <h3>
            This is Home Page.
        </h3>
        <button onClick={clickHandler}>Go to Labs Page.</button>
        <button onClick={backHandler}> Go Back</button>
        <button onClick={nextHandler}>Next Page</button>
    </div>
  )
}

export default Home