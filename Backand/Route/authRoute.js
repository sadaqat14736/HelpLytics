const express = require("express");
const Router = express.Router()

const auth = require("../Middlewere/authMiddlewere")
const { Signup, Login, Logout } = require("../Controller/authController")

Router.post("/signup", Signup)
Router.post("/login", Login)
Router.post("/logout", Logout)

module.exports = Router