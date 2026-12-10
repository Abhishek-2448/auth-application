import express from "express";
import { verifyToken,verifyAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/",(req,res)=>{
    res.send("Test route is working");
});

router.get("/protected", verifyToken, (req, res) => {
    return res.status(200).json({
        message: "You have accessed a protected route!",
        user: req.user
    });
});

router.get("/admin",verifyToken,verifyAdmin,(req,res)=>{
    return res.status(200).json({
        message: "Welcome Admin! You have access to this route.",
        user: req.user
    });
});

export default router;