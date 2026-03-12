import userModel from "../model/userModel.js";

export const create = async (req, res) => {
  try {
    const userData = new userModel(req.body);
    const { email } = userData;
    const userExist = await userModel.findOne({ email });
    if (userExist) {
      return res.status(500).send("User already exsit of this email!");
    }
    const savedUser = await userData.save();
    res.status(200).json({ message: "data successfully saved" });
  } catch (err) {
    res
      .status(500)
      .json({ err: "internal server error while creating data!!!!" });
  }
};
export const getallUsers = async (req, res) => {
  try {
    const userData = await userModel.find();
    if (userData.length === 0) {
      res.status(404).json({ message: "no data exist" });
    }
    res.status(200).json(userData);
  } catch (err) {
    res.status(500).json({ err: "internal server error!" });
  }
};
export const upDate = async (req, res) => {
  try {
    // return res.send("edit page!");
    const id = req.params.id;
    const userExist = await userModel.findOne({ _id: id });
    if (!userExist) {
      return res.status(404).json("User does not exsit at this email!");
    }
    const upDateUser = await userModel.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.status(201).json(upDateUser);
  } catch (err) {
    console.error("Error updating user:", err);
    res
      .status(500)
      .json({ error: "Internal server error while updating user!" });
  }
};
export const deleteUser = async (req, res) => {
  try {
    // return res.send("edit page!");
    const id = req.params.id;
    const userExist = await userModel.findOne({ _id: id });
    if (!userExist) {
      return res.status(404).json("User does not exsit at this email!");
    }
    const deleteUserData = await userModel.findByIdAndDelete(id);
    res.status(201).json(deleteUserData);
  } catch (err) {
    console.error("Error updating user:", err);
    res
      .status(500)
      .json({ error: "Internal server error while updating user!" });
  }
};

export const fetch = async (req, res) => {
  try {
    return res.send("hello world");
  } catch (err) {
    res.status(500).send({ err: "internal server error!" });
  }
};
