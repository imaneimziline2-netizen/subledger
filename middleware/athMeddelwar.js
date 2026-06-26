import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

export const authMiddleware = (req, res, next) => {
    // Jib token men header
    const authHeader = req.headers.authorization;
    if (!authHeader) {
        return res
            .status(401)
            .json({ message: "Access denied Token manquant." });
    }

    const token = authHeader.split(" ")[1]; // Bearer TOKEN

    try {
      
        const decoded = jwt.verify(token, process.env.JWT_SECRET || "secretkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk");

        //  Mets user decoded f req.user pour routes
        req.user = decoded;

        
        next();
    } catch (error) {
        return res.status(401).json({ message: "Token invalide" });
    }
};

  export const emaiExiste = async(req, res, next)=>{
  const  {email} = req.body;
  const emEx = await User.findOne({email});

  if(emEx){
      res.status(500).json({message : "email deja existe"})
    }
    next();
}

