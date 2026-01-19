import React from 'react'
import { useNavigate } from 'react-router-dom';

const PrivateRoute = ({isLoggedIn,children}) => {

    let navigate = useNavigate();
     if(isLoggedIn){
        return children;
     }
     else {
      return  navigate('/dashboard');
     }
}

export default PrivateRoute