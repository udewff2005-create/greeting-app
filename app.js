const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

// Home Page (GET)
app.get("/", (req, res) => {
res.send(`
<!DOCTYPE html>
<html>
<head>
<title>Greeting App</title>
<style>
body{
font-family: Arial;
background: linear-gradient(135deg,#4e54c8,#8f94fb);
height:100vh;
display:flex;
justify-content:center;
align-items:center;
}

.card{
background:white;
padding:40px;
border-radius:10px;
text-align:center;
box-shadow:0 10px 20px rgba(0,0,0,0.2);
}

input{
padding:10px;
width:200px;
margin:10px;
border-radius:5px;
border:1px solid #ccc;
}

button{
padding:10px 20px;
background:#4e54c8;
color:white;
border:none;
border-radius:5px;
cursor:pointer;
}
</style>
</head>

<body>

<div class="card">
<h1>Welcome</h1>
<p>Please enter your name</p>

<form method="POST" action="/submit">
<input type="text" name="username" placeholder="Enter your name" required>
<br>
<button type="submit">Get Greeting</button>
</form>

</div>

</body>
</html>
`);
});


// POST Request
app.post("/submit", (req, res) => {
const name = req.body.username;
res.redirect("/hello?name=" + name);
});


// Greeting Page (GET)
app.get("/hello", (req, res) => {
const name = req.query.name;

res.send(`
<!DOCTYPE html>
<html>
<head>
<title>Hello</title>
<style>

body{
font-family: Arial;
background: linear-gradient(135deg,#141e30,#243b55);
height:100vh;
display:flex;
justify-content:center;
align-items:center;
color:white;
}

.card{
background:rgba(255,255,255,0.1);
padding:40px;
border-radius:10px;
text-align:center;
}

a{
color:white;
text-decoration:none;
display:block;
margin-top:20px;
}

</style>
</head>

<body>

<div class="card">
<h1>Hello, ${name} 👋</h1>
<p>Nice to meet you!</p>

<a href="/">Go Back</a>
</div>

</body>
</html>
`);
});

app.listen(3000, () => {
console.log("Server running on http://localhost:3000");
});