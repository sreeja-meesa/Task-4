const API =
"http://localhost:5000";

loadPosts();

function loadPosts(){

fetch(
`${API}/posts`
)
.then(res => res.json())
.then(posts => {

const container =
document.getElementById(
"posts"
);

container.innerHTML = "";

posts.forEach(post => {

container.innerHTML += `

<div class="post">

<h3>${post.title}</h3>

<p>${post.content}</p>

<input
id="comment-${post.id}"
placeholder="Add Comment">

<button
onclick=
"addComment(${post.id})">

Comment

</button>

<button
onclick=
"deletePost(${post.id})">

Delete

</button>

</div>

`;

});

});

}

function createPost(){

const title =
document.getElementById(
"title"
).value;

const content =
document.getElementById(
"content"
).value;

fetch(
`${API}/posts`,
{

method:"POST",

headers:{
"Content-Type":
"application/json"
},

body:
JSON.stringify({
title,
content
})

}
)
.then(() => {

loadPosts();

});

}

function deletePost(id){

fetch(
`${API}/posts/${id}`,
{
method:"DELETE"
}
)
.then(() => {

loadPosts();

});

}

function addComment(id){

const comment =

document.getElementById(
`comment-${id}`
).value;

fetch(
`${API}/comments`,
{

method:"POST",

headers:{
"Content-Type":
"application/json"
},

body:
JSON.stringify({

postId:id,

comment

})

}
)
.then(() => {

alert(
"Comment Added"
);

});

}