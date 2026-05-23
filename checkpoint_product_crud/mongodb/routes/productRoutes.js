const express = require("express");
const ctrl = require("../controllers/NoSQLcontroller");

const router = express.Router();

router.route("/")
  .post(ctrl.createProduct)
  .get(ctrl.getAllProducts);

router.route("/:id")
  .get(ctrl.getProductById)
  .put(ctrl.updateProduct)
  .delete(ctrl.deleteProduct);

module.exports = router;
