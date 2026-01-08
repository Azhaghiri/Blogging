const Blog = require("../models/blogs");
const base64 = require("base-64");

const home = async (req, res) => {
  const perPage = 5;
  const page = parseInt(req.query.page) || 1;
  const sort = req.query.sort || "createdAt"; // default sort

  try {
    const blogs = await Blog.find()
      .sort({ [sort]: 1 })                // ✅ sorting
      .skip((page - 1) * perPage)         // ✅ pagination
      .limit(perPage);

    const count = await Blog.countDocuments();
    const totalPages = Math.ceil(count / perPage);

    res.render("Home.ejs", {
      message: null,
      blogData: blogs,
      currentPage: page,
      pages: totalPages,
      sort: sort                            // ✅ pass to EJS
    });

  } catch (err) {
    console.error(err);
    res.render("Home.ejs", {
      message: "Something went wrong, please try again",
      blogData: [],
      currentPage: 1,
      pages: 1,
      sort: "createdAt"
    });
  }
};


const myBlogs = async (req, res) => {
    try {
      const blogs = await Blog.find({ userId: req.session.userId }).sort({ createdAt: -1 });
      res.render("myBlogs", { blogs });
    } catch (err) {
      console.error(err);
      res.render("myBlogs", { blogs: [] });
  }
};


const addBlog = (req,res) => {
    res.render("addblogs.ejs",{message:null});
}

const createBlog = async (req, res) => {
  try {
    const { title, body } = req.body;

    await Blog.create({
      title,
      body,
      userId: req.session.userId
    });

    res.redirect("/myblogs");

  } catch (err) {
    console.error(err);
    res.redirect("/addblog");
  }
};

const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;

    await Blog.findByIdAndDelete(id);

    res.redirect("/myblogs");
  } catch (err) {
    console.error(err);
    alert("Something went wrong,plz try again");
    res.redirect("/myblogs");
  }
};

const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, body } = req.body;

    if (!title || !body) {
      return res.redirect(`/editblog/${id}`);
    }

    // Update only if user owns the blog
    const updated = await Blog.findOneAndUpdate(
      { _id: id, userId: req.session.userId },
      { title, body },
      { new: true }
    );

    if (!updated) {
      return res.redirect("/myblogs");
    }

    res.redirect("/myblogs");
  } catch (err) {
    console.error("Error updating blog:", err);
    res.redirect("/myblogs");
  }
};

const showEditBlog = async (req, res) => {
  try {
    const { id } = req.params;

    // Only allow owner to edit
    const blog = await Blog.findOne({
      _id: id,
      userId: req.session.userId
    });

    if (!blog) {
      return res.redirect("/myblogs");
    }

    res.render("editblog", { blog });
  } catch (err) {
    console.error("Error loading edit page:", err);
    res.redirect("/myblogs");
  }
};


module.exports = {home,myBlogs,addBlog,createBlog,deleteBlog,updateBlog,showEditBlog}