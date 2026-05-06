const express=require("express");
require("dotenv").config();

const app=express();
const Port=3000;

app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Hello start");
});



//register,login,logout
app.use("/auth",require("./routes/authRoutes"));
//CRUD operations
app.use("/tasks",require("./routes/taskRoutes"));
//admin action
app.use("/admin",require("./routes/adminRoutes"));


app.listen(Port,()=>{
    console.log(`Server running on https://localhost:${Port}`);
})