const router=require("express").Router();

//check valid user JWT
const auth=require("../middleware/authMiddleware");
//check logged in user has right role
const role=require("../middleware/roleMiddleware");

const {
    getUsers,
    getAllTask,
    deleteAnyTask,
    makeAdmin
}=require("../controllers/adminController");

router.get("/users",auth,role("admin"),getUsers);
router.get("/task",auth,role("admin"),getAllTask);
router.delete("/task/:id",auth,role("admin"),deleteAnyTask);
router.put("/make-admin/:id",auth,role("admin"),makeAdmin);

module.exports=router;