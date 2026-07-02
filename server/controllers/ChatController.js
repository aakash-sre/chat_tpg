import Chat from "../models/Chat.js"



//API Conatroller for createing a new chat
export const  createChat = async (req, res ) =>{
  try {
    const userId = req.user._id
   
    const ChatData = {
      userId,
      messages:[],
      name:"New Chat ",
      userName:req.user.name
    }

    await Chat.create(ChatData)
   res.json({success:true, message : "Chat created"})
  } catch (error) {
    res.json({success:false, message:error.message})
  }
}

// API controller for getting all chats

export const  getChat = async (req, res ) =>{
  try {
    const userId = req.user._id
    const chats = await await Chat.find({userId}).sort({updatedAt: -1});


   res.json({success:true, chats})
  } catch (error) {
    res.json({success:false, message:error.message});
  }
}

// API CONTROLLER FOR THE DELETING A CHAT 

export const  deleteChat = async (req, res ) =>{
  try {
   const userId = req.user._id
   const {chatId} = req.body

   await Chat.deleteOne({_id:chatId, userId})

   res.json({success:true,message: "deleted chat"})
  } catch (error) {
    res.json({success:false, message:error.message});
  }
}