const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

/* REGISTER */
exports.register = async (req, res) => {
  try {
    const { name, age, phone, email, address, pincode, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      age,
      phone,
      email,
      address,
      pincode,
      password: hashedPassword,
    });

    res.status(201).json({ message: "Registration successful" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

/* LOGIN */
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.json({ token });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
};

/* GET PROFILE */
exports.getProfile = async (req, res) => {
  const user = await User.findById(req.userId).select("-password");
  res.json(user);
};

/* UPDATE PROFILE */
exports.updateProfile = async (req, res) => {
  await User.findByIdAndUpdate(req.userId, req.body);
  res.json({ message: "Profile updated successfully" });
};

/* CHANGE PASSWORD */
exports.changePassword = async (req, res) => {
  const { oldPassword, newPassword } = req.body;

  const user = await User.findById(req.userId);
  const isMatch = await bcrypt.compare(oldPassword, user.password);

  if (!isMatch)
    return res.status(400).json({ message: "Old password incorrect" });

  user.password = await bcrypt.hash(newPassword, 10);
  await user.save();

  res.json({ message: "Password changed successfully" });
};

/* DELETE ACCOUNT */
exports.deleteAccount = async (req, res) => {
  await User.findByIdAndDelete(req.userId);
  res.json({ message: "Account deleted successfully" });
};
