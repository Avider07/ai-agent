import getAuth from "firebase-admin/auth";
import app from "../firebase";


export const login = async(req, res) => {
    try{
         const {token} = req.body;
         getAuth(app).verifyIdToken(token)
         
    }
    catch(error){
        res.status(500).json({ error: error.message });
    }
}
