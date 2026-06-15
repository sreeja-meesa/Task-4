const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

const postsFile =
path.join(__dirname, "posts.json");

const commentsFile =
path.join(__dirname, "comments.json");


// GET POSTS

app.get("/posts", (req, res) => {

    const posts =
    JSON.parse(
        fs.readFileSync(postsFile)
    );

    res.json(posts);

});


// CREATE POST

app.post("/posts", (req, res) => {

    const posts =
    JSON.parse(
        fs.readFileSync(postsFile)
    );

    const post = {

        id: Date.now(),

        title: req.body.title,

        content: req.body.content

    };

    posts.push(post);

    fs.writeFileSync(
        postsFile,
        JSON.stringify(posts, null, 2)
    );

    res.json(post);

});


// DELETE POST

app.delete("/posts/:id", (req, res) => {

    let posts =
    JSON.parse(
        fs.readFileSync(postsFile)
    );

    posts = posts.filter(
        post =>
        post.id != req.params.id
    );

    fs.writeFileSync(
        postsFile,
        JSON.stringify(posts, null, 2)
    );

    res.json({
        message: "Deleted"
    });

});


// ADD COMMENT

app.post("/comments", (req, res) => {

    const comments =
    JSON.parse(
        fs.readFileSync(commentsFile)
    );

    comments.push(req.body);

    fs.writeFileSync(
        commentsFile,
        JSON.stringify(comments, null, 2)
    );

    res.json({
        message: "Comment Added"
    });

});


// GET COMMENTS

app.get("/comments", (req, res) => {

    const comments =
    JSON.parse(
        fs.readFileSync(commentsFile)
    );

    res.json(comments);

});

app.listen(5000, () => {

    console.log(
        "Server running on port 5000"
    );

});