const express = require("express");
const mongoose = require("mongoose");
const routes = require("./routes");
const session = require("express-session");
const { checkAuth } = require("./utils/auth");

require("dotenv").config();

const app = express(); 
const port = 3000;

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
    secret:process.env.SECRET_KEY,
    resave:true,
    saveUninitialized:true
}))

mongoose.connect(`mongodb+srv://${process.env.MONGO_USER}:${process.env.MONGO_PASSWORD}@cluster0.fwlyhrt.mongodb.net/?retryWrites=true&w=majority`)
    .then(() => console.log("Connected to MongoDB"))
    .catch((error) => console.error("Error connecting to MongoDB:", error));

app.use(checkAuth)
app.use(routes); 
   
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});  