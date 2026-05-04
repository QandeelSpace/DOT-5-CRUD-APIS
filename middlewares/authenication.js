const jwt = require("jsonwebtoken");

const authenticate = (req, res , next) =>{
    const authHeader = req.headers.authorization;

    console.log("auther" , req.headers);
    

    if (!authHeader) {
        return res.status(401).json({
            message : "Incorrect login process"
        })
    }
try {
    const token = authHeader.split(" ")[1]

    console.log("token" , token);
    
    const decode = jwt.verify(token , process.env.SECRET)

    req.user = decode;

    console.log("details req user" , req.user);
    
    next()
} catch(err) {
    res.status(403).json("expired token")
}
}

module.exports = authenticate