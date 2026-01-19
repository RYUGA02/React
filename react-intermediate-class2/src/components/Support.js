import React from "react";
import { useNavigate } from "react-router-dom";

const Support = () => {
  const navigate = useNavigate();
  function clickHandler() {
    navigate("/labs");
  }

  function backHandler() {
    navigate(-1);
  }

  function nextHandler () {
    navigate(+1);
  }
  return (
    <div>
      <div>
        <h4>This is Support Page.</h4>
      </div>
      <button onClick={clickHandler}>Go to Labs Page.</button>
      <button onClick={backHandler}> Go Back</button>
      <button onClick={nextHandler}>Next Page</button>
    </div>
  );
};

export default Support;
