import {getAuth} from "firebase-admin/auth";
import app from "../config/firebase.js";
import User from "../models/users.js";
import redis from "../../../shared/redis/redis.js";


export const login = async(req, res) => {
    try{
         let {token} = req.body;
      let decoded = await getAuth(app).verifyIdToken(token)
      const user=await User.findOne({ firebaseUid: decoded.uid });
      if(!user){    
        user = await User.create({
          firebaseUid: decoded.uid,
          name: decoded.name,
          email: decoded.email,
          avatar: decoded.picture
        }); 
      }

      const sessionId=crypto.randomUUID(); 
      await redis.set(`session:${sessionId}`, user._id.toString(), "EX", 7 * 24 * 60 * 60);       
      res.cookie("session", sessionId, {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      });
      
      return res.status(200).json({ user });

      

       

         
    }
    catch(error){
        res.status(500).json({ error: error.message });
    }
}
