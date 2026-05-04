const User = require("../models/User");

const authorization = (permission) =>{
    return async (req,res , next) =>{
        const userId = req.user.id;

        const user = await User.findById(userId).populate("role")

        const permissions = user.role.permissions;

        const checked = permissions.includes(permission)

        if (!checked) {
            return res.status(403).json({message : "unauthrization"})
        }

        next()
    }
}

module.exports = authorization