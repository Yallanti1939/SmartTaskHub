const User = require("../models/User");

const getUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

const createUser = async (req, res) => {
  const user = await User.create(req.body);
  const userObject = user.toObject();
  delete userObject.password;

  res.status(201).json(userObject);
};

module.exports = {
  getUsers,
  createUser,
};
