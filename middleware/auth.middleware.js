let jwt = require('jsonwebtoken')
module.exports.auth = (type) =>async (req,res,next)=>{
    try {
        let  token = req.header('Authorization');

        if (!token) {
            return res.status(401).send({message : 'access denied',sucess:false})
        }

        let decoded = jwt.verify(token,process.env.JWT_SECRET)

        if (!decoded) {
            return res.status(401).send({message : 'invalid token',sucess:false})
        }

        else if(!type.includes(decoded.type)) {
            return res.status(403).send({message:"you do not have permission to access",sucess:false})
        }
        next()
    }catch (error) {
       return res.status(500).json({message:"Internal server error",status:false})
    
    }
}