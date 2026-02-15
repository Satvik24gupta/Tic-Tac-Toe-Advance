import React, { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
const API_Base_Url = import.meta.env.VITE_API_Base_Url


const ProtectedRoute = ({children}) => {
    // const isAuthenicated = localStorage.getItem("token")
    const [isAuthenticated, setIsAuthenticated] = useState(null)
    useEffect(() => {
      fetch(API_Base_Url+"auth/isAuthenticated",{
        method: "POST",
        headers: {
        "Content-Type": "application/json"
        },
        credentials:"include"
        })
        .then((res)=>res.json())
        .then((data)=>{
            console.log("data: ", data)
            console.log("Test Statement 1")
            // isAuthenicated = true
            setIsAuthenticated(data.success)
        })
        .catch((err)=>{
            console.log(err.message)
            setIsAuthenticated(false)
        })
    
    }, [])
    

    if(isAuthenticated==null){
        return(
            <div>Loading ...</div>
        )
    }
    if(!isAuthenticated){
        return <Navigate to={"/login"} replace/>
    }
    else{
        return (
            children
        )
    }
}

export default ProtectedRoute


// import { useEffect, useState } from "react";
// import { Navigate } from "react-router-dom";

// const API_Base_Url = import.meta.env.VITE_API_Base_Url;

// const ProtectedRoute = ({ children }) => {
//   const [isAuthenticated, setIsAuthenticated] = useState(null);

//   useEffect(() => {
//     fetch(API_Base_Url + "auth/isAuthenticated", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       credentials: "include"
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         setIsAuthenticated(data.success);
//       })
//       .catch(() => {
//         setIsAuthenticated(false);
//       });
//   }, []);

//   // ⏳ While checking auth
//   if (isAuthenticated === null) {
//     return <div>Loading...</div>;
//   }

//   // ❌ Not authenticated
//   if (!isAuthenticated) {
//     return <Navigate to="/login" replace />;
//   }

//   // ✅ Authenticated
//   return children;
// };

// export default ProtectedRoute;
