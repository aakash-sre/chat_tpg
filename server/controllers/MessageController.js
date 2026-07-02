import imagekit from "../configs/imagekit.js"
import Chat from "../models/Chat.js"
import User from "../models/User.js"
import axios from 'axios'
import openai from "../configs/openai.js"


// Text-base AI Chat Message Controller
export const textMessageController  = async( req, res) =>{
  try {
     const userId = req.user._id

    if(req.user.credits < 1 ){
     return res.json({success:false , message : "You dont have enough credits"})
    }
    const {chatId, prompt} = req.body

    const chat = await Chat.findOne({userId, _id:chatId})
    chat.messages.push({role:"user",content: prompt, timestamps:Date.now(),isImage:false})
    

    const {choices}= await openai.chat.completions.create({
    model: "gemini-2.5-flash",
    messages: [
        
        {
            role: "user",
            content: prompt,
        },
    ],
});

const reply = {...choices[0].message, timestamps:Date.now(),isImage:false}

res.json({success:true, reply})

chat.messages.push(reply)
await chat.save()
await User.updateOne({_id:userId}, {$inc:{credits: -1}})
// inc = incrimental 
  } catch (error) {
    res.json({success:false , message:error.message})
  }
}

// Image generation message Controller 

export const imageMessageController = async (req , res) =>{
  try {
    
    const userId = req.user._id;
    
    // check credits
    if(req.user.credits < 1 ){
      return res.json({success:false , message : "You dont have enough credits"})
    }

    const {prompt, chatId , isPublished} = req.body;
    
    // Find chat 

    const chat = await Chat.findOne({userId, _id:chatId});
    

    // push user message
    chat.messages.push({role:"user",
      content: prompt,
       timestamps:Date.now(),
       isImage:false});

       

      //  Encode the prompt

      const encodedPrompt = encodeURIComponent(prompt);

      // Construct ImagesKit Ai generation  URL

      const generatedImageUrl = `${process.env.IMAGEKIT_URL_ENDPOINT}/ik-genimg-prompt-${encodedPrompt}/quicktpg/${Date.now()}.png?tr=w-800, h-800`;
      
      

      // Trigger generation AI generation URL
      const aiImageResponse =  await axios.get(generatedImageUrl, {responseType: "arraybuffer"});
      

      //  convert to base64

      const base64Image = `data:image/png;base64,${Buffer.from(aiImageResponse.data,"binary").toString('base64')}`;
      

      // Uploade to ImageKit media libreary


      const uploadResponse = await imagekit.files.upload({
        file:base64Image,
        fileName: `${Date.now()}.png`,
        folder:"quicktpg"
      });
      
     const reply = {
      role:'assistant',
      content:uploadResponse.url,
       timestamps:Date.now(),
       isImage:true,
       isPublished
      }

      res.json({success:true, reply})

      chat.messages.push(reply)

      await chat.save()

      await User.updateOne({_id:userId}, {$inc:{credits: -1}})


  } catch (error) {
    return res.json({success:false , message :error.message});
  }
}