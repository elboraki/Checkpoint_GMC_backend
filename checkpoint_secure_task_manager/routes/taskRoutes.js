const express = require("express");
const taskController = require("../controllers/taskController");
const verifyToken = require("../middlewares/verifyToken");

const router = express.Router();

router.use(verifyToken);

router.route("/")
  .get(taskController.getMyTasks)
  .post(taskController.createTask);

router.delete("/:id", taskController.deleteTask);

module.exports = router;
