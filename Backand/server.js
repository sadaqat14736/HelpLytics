const express = require("express");
const cors = require("cors")
const cookieParser = require("cookie-parser");
const dbCon = require("./Db/dbConnection");
const authRoute = require("./Route/authRoute")

require("dotenv").config()
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true })) // for parsing application/x-www-form-urlencoded
app.use(cookieParser());
dbCon()

app.use("/api/auth", authRoute)



// confirmation 

app.get("/", (req, res) => {
    res.send("app is working")
})

app.listen(PORT , () => {
    console.log(`Server running at http://localhost:${PORT}`)
})