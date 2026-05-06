const express=require("express");
const router=express.Router();

//actual logic for CRUD operation
const{
    createTask,
    getTask,
    getTaskById,
    updateTask,
    deleteTask
}=require("../controllers/taskController");


//check is loggin
const auth=require("../middleware/authMiddleware");

router.post("/",auth,createTask);
router.get("/",auth,getTask);
router.get("/:id",auth,getTaskById);
router.put("/:id",auth,updateTask);
router.delete("/:id",auth,deleteTask);

module.exports=router;