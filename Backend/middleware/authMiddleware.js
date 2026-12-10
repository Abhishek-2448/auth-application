import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if(!authHeader){
        return res.status(401).json({
            message:"Access denied. No token provided."
        })
    }

    const token = authHeader.split(" ")[1];

    if(!authHeader.startsWith("Bearer ") || !token){
        return res.status(401).json({
            message:"Invalid authorization header format."
        })
    }

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }catch(error){
        return res.status(401).json({
            message: "Invalid or expired token."
        });
    }
};


export const verifyAdmin =(req,res,next)=>{
    if(req.user.role !=="admin"){
        return res.status(403).json({
            message: "Access denied. Admin permission required."
        });
    }
    next();
};