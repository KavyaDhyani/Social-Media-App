import jwt from 'jsonwebtoken';

const isAuth = async(req, res, next)=>{
    const token = req.cookies.token

    if(!token){
        res.send(404).json({message:"Token not found"})
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        console.log(decoded)
        req.userId = decoded.id
        next()
        
    } catch (error) {
        return res.status(401).json({message:"Invalid token"})
    }
}

export default isAuth