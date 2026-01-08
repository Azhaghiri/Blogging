const User = require("../models/Users");
const bcrypt = require("bcrypt");
const base64 = require("base-64");

const signup = (req,res) => {
    res.render("signup.ejs",{message:null});
}

const loginPage = (req,res) => {
    res.render("login.ejs",{message:null});
}

const register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.render("signup.ejs", { message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = new User({ name, email, password: hashedPassword });
        await user.save();

        res.render("login.ejs", { message: "User registered successfully" });
    } catch (error) {
        res.render("signup.ejs", { message: "Error registering user" });
    }
}
 
const login =  async (req, res) => {
    try {
        const { email, password } = req.body;
        
        const user = await User.findOne({ email });
        if (!user) {
            return res.render("login.ejs", { message: "User not found" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
           
            return res.render("login.ejs", { message: "Invalid password" });
        }
        req.session.userId = user._id;  
        res.redirect("/");
    } catch (error) {
        res.render("login.ejs", { message: "Error logging in" });
    }
}

const allUsers = (req,res) => {
    User.find()
    .then(response => {
        res.json(response);
    })
    .catch(error => {
        console.error(error);
        res.status(500).json({ error: "Error fetching users" });
    })
}

const logout = (req,res) => {
    req.session.destroy(() => {
        res.redirect("/login");
    })
} 

module.exports = {
    signup,
    loginPage,
    register,
    login,
    allUsers,
    logout
}
