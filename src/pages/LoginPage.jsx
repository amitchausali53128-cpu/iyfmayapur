import { login } from "../utils/lmsState"
import { useState } from "react"
import FadeUp from "../utils/motions/FadeUp";
import { Link } from "react-router-dom";

export default function LoginPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);
    
    const handleLogin = async ()=>{
      try {
       const res = await login(email, password);

       if(res.error){
        setError(res.error);
        alert(res.error);
       }else{
        setError(null);
        const token = res.token;
        localStorage.setItem('token', token);
        alert("User logged in successfully!");
        window.open("/dashboard", "_self");
    }
  }catch(err){
    alert(err.message || "An error occurred during login.");
  }


    
      }


  return (
    // 1. Full-screen flex wrapper to center the card perfectly
    <FadeUp>
    <div className="flex min-h-screen w-full items-center justify-center bg-gray-50 p-4">
      
      {/* 2. Login Card: Switched from w-fit to w-full max-w-sm for a modern form look */}
      <div className="w-full max-w-sm min-h-40 p-6 bg-yellow-100 rounded-xl shadow-md flex flex-col gap-4">
        
        

        {/* Form Title */}
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-2 font-host ">Welcome Back</h2>

        {/* Username Field */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Email</label>
          <input 
            type="text" 
            className="border-2 border-black rounded-lg p-2 bg-white outline-none focus:ring-2 focus:ring-blue-500" 
            onChange={(e)=>setEmail(e.target.value)}

          />
        </div>

        {/* Password Field */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Password</label>
          <input 
            type="password" 
            className="border-2 border-black rounded-lg p-2 bg-white outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e)=>setPassword(e.target.value)} 
          />
        </div>
        
        
        {
          error && <p className="text-red-500 text-sm">{error}</p>
        }

        {/* Login Button */}
        <button className="bg-blue-500 text-white font-semibold rounded-lg p-2.5 mt-2 w-full hover:bg-blue-600 transition-colors cursor-pointer disabled:hover:cursor-not-allowed disabled:bg-blue-200" onClick={handleLogin} 
        disabled={!email || !password || error }
        >
          Login
        </button>

          <p className="mx-auto">New here ? <Link to='/register'
            className="text-blue-500 hover:text-blue-700 font-semibold transition-colors cursor-pointer"
          >Register</Link> </p>
      </div>
    </div>
    </FadeUp>
  )
}
