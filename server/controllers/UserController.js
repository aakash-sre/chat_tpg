import User from "../models/User.js";
import jwt from 'jsonwebtoken'
import bcrypt from "bcryptjs";
import Chat from "../models/Chat.js";

// generate JWT
const generateToken = (id)=>{
  return jwt.sign({id}, process.env.JWT_SECRET,{
    expiresIn: '60d'
  })
}
// ApI to register user

export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.json({
        success: false,
        message: "User already exists",
      });
    }

    const user = await User.create({
      name,
      email,
      password,
    });

    const token = generateToken(user._id);

    return res.json({
      success: true,
      token,
    });

  } catch (error) {
    return res.json({
      success: false,
      message: error.message,
    });
  }
};



//  API to login user
// 
// 

export const loginUser = async (req, res) => {
  try {

    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });

    // Check password
    if(user){
      const isMatch = await bcrypt.compare(password, user.password)

      if(isMatch){
        const token = generateToken(user._id);
        return res.json({success:true, token})
      }
    }
      return res.json({success:false, message:"invalide email or password"})
  } catch (error) {
     return res.json({
      success: false,
      message: error.message,
    });
  }
};

// API to get user data 

export const getUser = async (req , res) =>{
  try {
    const user = req.user;
    return res.json({success: true, user})

  } catch (error) {
    return res.json({success:false, message:error.message})
  }
};


// API to egt published images
export const getPublishedImages = async (req, res)=>{
  try {
    const publishedImageMessage = await Chat.aggregate([
      {$unwind:"$message"  },
      {
        $match:{
          "messages.isImage":true,
          "messages.isPublished":true
        }
      },
      {
        $project:{
          _id:0,
          imagesUrl:"$messages.content0",
          userName:"$userName"
        }
      }
    ])

    res.json({success:true, images:publishedImageMessage.reverse()})
  } catch (error) {
    return res.json({success:false, message:error.message})
  }
}






