const express = require("express");
const path = require("path");
const authRoutes = require("./Routes/authRoutes");
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use(express.static("Public"));

app.use("/api/auth",authRoutes);

app.get("/",(req,res)=>{
res.sendFile(path.join(__dirname,"Views/login.html"));
});

app.listen(5000,()=>{
console.log("Server running on port 5000");
});