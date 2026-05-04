const express = require("express");
const { createRole, fetchingRoles } = require("../controllers/roles.controller");

const roleRouter = express.Router();

roleRouter.post("/" , createRole);
roleRouter.get("/" , fetchingRoles);


module.exports = roleRouter;