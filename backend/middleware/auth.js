import jwt from "jsonwebtoken"

const authMiddleware = async (req,res,next) => {
    const {token} = req.headers;
    if (!token) {
        return res.json({success:false,message:"Not Authorized Login Again"})
    }
    try {
        console.log("Token:", token);
        const token_decode = jwt.verify(token,process.env.JWT_SECRET);
        console.log("Decoded:", token_decode);
        if (!req.body) {
    req.body = {};
}
        req.body.userId = token_decode.id;
        console.log("UserId:", req.body.userId);
        next();
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
        
    }
}

export default authMiddleware;