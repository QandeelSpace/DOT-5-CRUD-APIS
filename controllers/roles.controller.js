const Role = require("../models/Role");

const createRole = async (req, res) => {
    try {
        const { name, permissions } = req.body;

        const role = await Role.create({
            name,
            permissions
        })

        res.status(201).json({
            message: "New role was created",
            data: role
        })
    } catch (err) {
        res.status(500).json({
            message: "Server Error"
        })
    }
}

const fetchingRoles = async (req, res) => {
    try {
        const roles = await Role.find();

        res.status(200).json(roles)
    } catch (err) {
        res.status(500).json({
            message: "Server Errro"
        })
    }
}

module.exports = {
    createRole,
    fetchingRoles
}