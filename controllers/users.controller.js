const Role = require("../models/Role");
const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const getAllUsers = async (req, res) => {
    console.log(req.user.id);

    try {
        const users = await User.find({ isDeleted: false }).select("firstName lastName email").skip(2).limit(2)

        res.status(200).json({
            message: "All users was fetching sccussfully",
            data: users
        })
    } catch (err) {
        res.status(500).json({
            message: "Internal Server Error"
        })
    }
}

const getUserBasedID = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                message: "ID User is required"
            })
        }

        const user = await User.findById(id)

        if (!user) {
            return res.status(404).json({
                message: "user not found"
            })
        }

        res.status(200).json({
            message: "fetching the user was done",
            data: user
        })

    } catch (err) {
        res.status(500).json({
            message: "Server Error"
        })
    }
};

const getUserBasedEmail = async (req, res) => {
    try {
        const { email } = req.query;

        const user = await User.findOne({ email })

        if (!user) {
            return res.status(404).json({
                message: "User Email was not found"
            })
        }

        res.status(200).json({
            message: "fetching done",
            data: user
        })
    } catch (err) {
        res.status(500).json({
            message: "Server Error"
        })
    }
}
/* 
const register = async (req, res) => {
    try {
        console.log("check function one");

        const { firstName, lastName, email, password } = req.body;

        if (!firstName || !lastName || !email || !password) {
            return res.status(400).json({
                message: "Data missing"
            })
        }

        console.log("check data body ", firstName, lastName, email, password);


        //const userExist = await User.findOne({ email });
        const userExist = await User.getInfo(email)
        console.log(userExist.getEmail());
        

        if (userExist) {
            return res.status(409).json({
                message: "Email is already registered"
            })
        }
        

        const user = await User.create({
            firstName,
            lastName,
            email,
            password
        })

        res.status(201).json({
            message: "New user was creation",
            data: user
        })

    } catch (err) {
        res.status(500).json({
            message: "Server Error"
        })
    }
};
 */
// OTP code for checking email using sender email like emailjs nodemain

const updateUserProfile = async (req, res) => {
    try {
        const { id } = req.params;
        const { firstName, lastName, email } = req.body;

        if (!id) {
            return res.status(400).json({
                message: "Id User is required"
            })
        }
        /* , {new : true} */
        //const user = await User.findByIdAndUpdate(id, { firstName, lastName, email } , {new : true});
        //const user = await User.updateOne({ _id: id }, { firstName, lastName, email }, { new: true });
        const user = await User.findOneAndUpdate({ _id: id }, { firstName, lastName, email }, { new: true });

        if (!user) {
            return res.status(404).json({
                messsage: "User was updated",
                data: user
            })
        }

        res.status(200).json({
            message: "Updates was done",
            data: user
        })
    } catch (err) {
        res.status(500).json({
            message: "Server Error"
        })
    }
};


// Hard Delete
const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                message: "ID is required"
            })
        }

        await User.findByIdAndDelete(id);

        //res.status(204).send()

        res.status(200).json({
            message: "User was deleted"
        })
    } catch (err) {
        res.status(500).json({
            message: "Server Error"
        })
    }
}

const deleteUserSoft = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id) {
            return res.status(400).json({
                message: "ID is required"
            })
        }

        const user = await User.findByIdAndUpdate(id, { isDeleted: true })

        res.status(200).json({
            "message": "User account was deleted"
        })
    } catch (err) {
        res.status(500).json({
            message: "Server Error"
        })
    }
}

const register = async (req, res) => {
    try {

        const { firstName, lastName, email, password } = req.body;


        if (!firstName || !lastName || !email, !password) {
            return res.status(400).json({
                message: "Missing Data"
            })
        }

        const existUser = await User.findOne({ email });

        if (existUser) {
            return res.status(409).json({
                message: "User already registered"
            })
        }
        /*      const salt = process.env.SALT;
             console.log("salting", salt); */


        /*   const hashPassword = await bcrypt.hash(password, 9); */

        const role = await Role.findOne({ name: "user" })

        const user = await User.create({
            firstName,
            lastName,
            email,
            password,
            role: role._id
        })

        res.status(201).json({
            message: "account was created",
            data: user
        })
    } catch (err) {
        res.status(500).json({
            messsage: err.message
        })
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email }).populate("role");

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        const isMatch = await bcrypt.compare(password, user.password);
        console.log("is matching pass", isMatch);

        /*    const isMatch = user.comparePassword(password) */


        if (!isMatch) {
            return res.status(404).json({
                message: "Password incorrcet"
            })
        }

        console.log("user details", user);


        const payload = {
            id: user._id,
            role: user.role.name
        }

        const generate = jwt.sign(payload, process.env.SECRET, { expiresIn: "1d" })

        res.status(200).json({
            message: "Login Done successfully",
            data: user,
            token: generate
        })


    } catch (err) {
        res.status(500).json({
            message: err.message
        })
    }
}

module.exports = {
    getAllUsers,
    getUserBasedEmail,
    getUserBasedID,
    register,
    updateUserProfile,
    deleteUser,
    deleteUserSoft,
    login
}