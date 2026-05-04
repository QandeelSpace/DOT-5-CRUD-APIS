const express = require("express");
const { getAllUsers, getUserBasedID, getUserBasedEmail, register, updateUserProfile, deleteUser, deleteUserSoft, login } = require("../controllers/users.controller");
const authenticate = require("../middlewares/authenication");
const authorization = require("../middlewares/authorization");

const userRouter = express.Router()


userRouter.get("/",authenticate,authorization("read"), getAllUsers);
userRouter.get("/user", getUserBasedEmail);

userRouter.get("/user/:id", getUserBasedID);

userRouter.post("/create", register);
userRouter.put("/update/:id", updateUserProfile);
userRouter.delete("/delete/:id", deleteUser);
userRouter.delete("/soft/:id", deleteUserSoft);
userRouter.post("/login" , login)


module.exports = userRouter;