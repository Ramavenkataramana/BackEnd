
const express = require("express");
const app = express();
const port = 3000;
const path = require("path");

// Middleware
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

// Posts data
let posts = [
    {
        username: "Arjun Sharma",
        content: "Dream big, work hard, and make it happen! 🚀"
    },
    {
        username: "Priya Reddy",
        content: "Life is better when you surround yourself with positive people. 💜"
    },
    {
        username: "Rahul Verma",
        content: "Consistency is the key to success. Never give up! 🔥"
    },
    {
        username: "Sneha Patel",
        content: "Enjoy every little moment. Happiness is found in simple things. ✨"
    }
];
// Home page - Display all posts
app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
});

// Create post page
app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
});

// Add new post
app.post("/posts", (req, res) => {
    let { username, content } = req.body;

    username = username.trim();
    content = content.trim();

    if (!username || !content) {
        return res.redirect("/posts/new");
    }

    posts.push({ username, content });

    res.redirect("/posts");
});

// Redirect home
app.get("/", (req, res) => {
    res.redirect("/posts");
});

// Start server
app.listen(port, () => {
    console.log(`Postify is running at http://localhost:${port}/posts`);
});
