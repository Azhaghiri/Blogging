const { signup, loginPage, register, login, allUsers,logout } = require("./Controller/UserController");
const express = require("express");
const {requireAuth} = require("./utils/auth");
const { home, myBlogs, addBlog,createBlog,deleteBlog,updateBlog,showEditBlog } = require("./Controller/blogController");
const router = express.Router();

router.get("/signup", signup);

router.get("/login", loginPage);

router.post("/register", register);

router.post("/login", login);

router.get("/allUsers", requireAuth ,allUsers);  

router.get("/logout",logout);

router.get("/",home);

router.get('/home',home);

router.get('/myblogs',myBlogs);

router.get('/addblog',addBlog);

router.post('/createblog',createBlog);

router.get('/editblog/:id', showEditBlog);
router.post('/editblog/:id', updateBlog);


router.get('/deleteblog/:id',deleteBlog);
 
module.exports = router; 