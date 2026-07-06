import {catchAsyncErr} from "../middlewares/catchAsyncErr.js"
import {Message} from "../models/messageSchema.js"
import ErrorHandler from "../middlewares/errorMiddleware.js";

export const sendMessage = catchAsyncErr (async(req, resp, next)=>{
    console.log("BODY", req.body);
     const {firstName, lastName, email, phone, message} = req.body;

     if(!firstName || !lastName || !email || !phone || !message){
        return next(new ErrorHandler("Please fill full form", 400))
     }
    await Message.create({firstName, lastName, email, phone, message});
    resp.status(200).json({
        success:true,
        message:"Message send successfully",
    })
})

export const getAllMessages = catchAsyncErr(async(req, resp, next)=>{
    const messages = await Message.find();
    resp.status(200).json({
        success:true,
        messages,
    })
})