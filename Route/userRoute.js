const express = require("express");
const {
  userCreate,
  getUser,
  deleteUser,
  getUserById,
  userUpdate,
} = require("../Controller/userControl");

const router = express.Router();

router.route("/register").post(userCreate);
router.route("/users").get(getUser);
router.route("/users/:id").delete(deleteUser);
router.route("/users/:id").get(getUserById);
router.route("/users/:id").put(userUpdate);


module.exports = router;
