const userModel = require("../Models/user");

const userCreate = async (req, res) => {
  const { Name, Age, Email, Password } = req.body;
  console.log("after DS :", req.body);

  
  try {
    const userDetails = await userModel.create({
      Name,
      Age,
      Email,
      Password,
    });
    res.json({ status: true, data: userDetails });
  } catch (error) {
    res.json({ status: false, error: {} });
    return res.status(500).json("issue warranted");
  }
};

const getUser = async (req, res) => {
  try {
    const userDetails = await userModel.find();
    res.json(userDetails);
  } catch (error) {
    console.log("fetch error :", error);
    return res.status(500).json("internal server issue");
  }
};

const deleteUser = async (req, res) => {
  const userId = req.params.id;

  try {
    const deleteUser = await userModel.findByIdAndDelete(userId);
    res.json("Deleted successfully");
  } catch (error) {
    console.log("cant delete :", error);
  }
};

const getUserById = async (req,res) =>{
  const getId = req.params.id
  try {
    const singleUser = await userModel.findById(getId)
    res.json(singleUser)
  } catch (error) {
    return res.status(500).json("get issue")
    console.log("issue warranted");
    
  }
}

const userUpdate = async (req,res) =>{
  const getId = req.params.id;
  const { Name, Age, Email, Password } = req.body;

  try {
    const updatedUser = await userModel.findByIdAndUpdate(getId,{ Name, Age, Email, Password },{new:true})
    res.json(updatedUser)
  } catch (error) {
    return res.status(500).json("issue warranted")
    
  }
}

module.exports = { userCreate, getUser, deleteUser,getUserById,userUpdate};
