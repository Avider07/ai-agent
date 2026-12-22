 import React from 'react'
import { signInWithPopup } from "firebase/auth"
import { auth, googleProvider } from "./utils/firebase"
import api from "../axios";

const App = () => {
  const handleLogin = async (token) => {
    const response = await api.post("/auth/login", { token });
    console.log(response.data);
    return response.data;
  }
  const googleSignIn = async () => {
  
  const data = await signInWithPopup(auth, googleProvider)
  const resp = await handleLogin(await data.user.getIdToken());
  console.log(`google signin function data`)
  console.log(data);
  
  
  }
  return (
    <div className="w-screen h-screen flex items-center justify-center bg-black text-white">
      <div onClick={googleSignIn} className="font-bold text-2xl border p-4 cursor-pointer hover:bg-gray-800 transition bg-yellow-500 rounded">continue with google</div>
      </div>
  )
}

export default App