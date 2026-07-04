import jwt from "jsonwebtoken";

const generateToken = (id:string,role:string)=>{
    const token = jwt.sign({
        id,
        role
    },process.env.JWT_SECRET!)
    return token;
}

const verifyToken = (token:string)=>{
    return jwt.verify(token,process.env.JWT_SECRET!)
}

export {generateToken,verifyToken}