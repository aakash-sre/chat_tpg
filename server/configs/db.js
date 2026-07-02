import mongoose from "mongoose";

const connectDB = async ()=>{
  try {

    mongoose.connection.on('connected' , ()=> console.log('Database connnected bhaiya ! '))
    await mongoose.connect(`${process.env.MONGODB_URI}/quicktgp`)
  } catch (error) {
    console.log(error.message)
  }
}

export default connectDB;