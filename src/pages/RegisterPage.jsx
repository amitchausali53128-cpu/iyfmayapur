import { registerUser } from "../utils/lmsState"
import { useRef, useState } from "react"
import { Link } from "react-router-dom";
import FadeUp from "../utils/motions/FadeUp";

export default function RegisterPage() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const confirmPass = useRef(null);
    const [adminSecret, setAdminSecret] = useState(""); // State for admin secret

    const [role, setRole] = useState("user"); // Default role is 'user'

  
    const handleRegister = async ()=>{

       await registerUser({email, password, name, role, adminSecret}); // Pass adminSecret to the registerUser function
       localStorage.removeItem('token');
       alert("User registered successfully!");
       window.open("/login", "_self");
    }

    const [error, setError] = useState(null);

  return (
    // 1. Full-screen flex wrapper to center the card perfectly
    <FadeUp>
    <div className="flex min-h-screen w-full items-center justify-center bg-gray-50 p-4">
      
      {/* 2. Login Card: Switched from w-fit to w-full max-w-sm for a modern form look */}
      <div className="w-full max-w-sm min-h-40 p-6 bg-yellow-100 rounded-xl shadow-md flex flex-col gap-4">

        <select name="role" className=" rounded-lg p-2 bg-white outline-none focus:ring-2 focus:ring-blue-500 w-fit " onChange={(e)=>setRole(e.target.value)} value={role}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
        
        {/* Form Title */}
        <h2 className="text-xl font-bold text-center text-gray-800 mb-2">Welcome to LMS</h2>

        {/* Username Field */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Name</label>
          <input 
            type="text" 
            className="border-2 border-black rounded-lg p-2 bg-white outline-none focus:ring-2 focus:ring-blue-500" 
            onChange={(e)=>setName(e.target.value)}

          />
        </div>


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
         {/* Password Field */}
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Confirm Password</label>
          <input ref={confirmPass}
            type="password" 
            className="border-2 border-black rounded-lg p-2 bg-white outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e)=>{
                if(e.target.value !== password){
                    setError("Passwords do not match") 
                }
                else{
                    setError(null)
                }
            }} 
          />
        </div>
        {role==='admin' && <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Admin Secret</label>
          <input 
            type="password" 
            className="border-2 border-black rounded-lg p-2 bg-white outline-none focus:ring-2 focus:ring-blue-500"
            onChange={(e)=>setAdminSecret(e.target.value)} 
          />
        </div>}
        {
            error && <p className="text-red-500 text-sm">{error}</p>
        }

        {/* Login Button */}
        <button className="enabled:bg-blue-500 text-white font-semibold rounded-lg p-2.5 mt-2 w-full enabled:hover:bg-blue-600 transition-colors cursor-pointer disabled: bg-blue-200 disabled:cursor-not-allowed" onClick={handleRegister} disabled={error !== null || !(name && email && password) || !confirmPass.current || !confirmPass.current.value || (role==='admin' && !adminSecret)} >
          Register
        </button>

      <p className="mx-auto">Already registered? <Link to='/login'
            className="text-blue-500 hover:text-blue-700 font-semibold transition-colors cursor-pointer"
          >Login</Link> </p>
      </div>
    </div>
    </FadeUp>
  )
}
