import { catchAsyncErr } from "../middlewares/catchAsyncErr.js"
import ErrorHandler from "../middlewares/errorMiddleware.js";
import { User } from "../models/userSchema.js";
import {generateToken} from "../utils/jwtToken.js";
import cloudinary from "cloudinary"

export const patientRegister = catchAsyncErr(async (req, resp, next) => {
    console.log("BODY", req.body);
    const { firstName, lastName, email, phone, password, gender, dob, nic, role } = req.body;

    if(!firstName || !lastName || !email || !phone || !password || !gender || !dob || !nic || !role){
        return next(new ErrorHandler("Please fill full form!", 400))
    }

    let user = await User.findOne({ email });
    if(user){
        return next(new ErrorHandler("User Already registered!", 400))
    }

    user = await User.create({firstName, lastName, email, phone, password, gender, dob, nic, role });

    generateToken(user, "User registered", 200, resp);

});


export const login = catchAsyncErr(async (req, resp, next) => {
    console.log("BODY", req.body);
    const {email, password, confirmPassword, role } = req.body;

    if(!email || !password || !confirmPassword || !role){
        return next(new ErrorHandler("Please provide all details!", 400))
    }

    if(password !== confirmPassword){
        return next(new ErrorHandler("Password and Confirm Password do not match!", 400))
    }

    let user = await User.findOne({ email }).select("+password");
    if(!user){
        return next(new ErrorHandler("Invalid Email or Password!", 400))
    }

    const isPasswordMatched = await user.comparePassword(password)
     if(!isPasswordMatched){
        return next(new ErrorHandler("Invalid Email or Password!", 400))
    }

    if(role !== user.role){
        return next(new ErrorHandler("User with this role not found!", 400))
    }

    generateToken(user, "User Logged In Successfully", 200, resp);
})


export const addNewAdmin = catchAsyncErr(async (req, resp, next)=>{
    const { firstName, lastName, email, phone, password, gender, dob, nic } = req.body;

    if(!firstName || !lastName || !email || !phone || !password || !gender || !dob || !nic ){
        return next(new ErrorHandler("Please fill full form!", 400))
    }

    const isRegistered = await User.findOne({email});
    if(isRegistered){
        return next(new ErrorHandler(`${isRegistered.role} with this email Already exists!`, 400))
    }

    const admin = await User.create({firstName, lastName, email, phone, password, gender, dob, nic, role:"Admin"});

    resp.status(200).json({
        success: true,
        message: "New Admin Registered"
    })
})


export const getAllDoctors = catchAsyncErr(async (req, resp, next)=>{
    const doctors = await User.find({ role: "Doctor"});

    resp.status(200).json({
        success: true,
        doctors
    })
})

export const getUserDetails = catchAsyncErr(async (req, resp, next)=>{
    const user = req.user;

     resp.status(200).json({
        success: true,
        user
    })
})

export const logoutAdmin = catchAsyncErr(async (req, resp, next)=>{

     resp.status(200).cookie("adminToken","",{
        httpOnly: true,
        expires: new Date(Date.now())
     }).json({
        success: true,
        message:"Admin Logged Out Successfully!"
    })
})

export const logoutPatient = catchAsyncErr(async (req, resp, next)=>{

     resp.status(200).cookie("patientToken","",{
        httpOnly: true,
        expires: new Date(Date.now())
     }).json({
        success: true,
        message:"Patient Logged Out Successfully!"
    })
})

export const addNewDoctor = catchAsyncErr(async (req, resp, next)=>{

    if(!req.files || Object.keys(req.files).length === 0){
        return next(new ErrorHandler("Doctor Avatar required", 400))
    }

    const {docAvatar}= req.files;
    const allowedFormats = ["image/png", "image/jpeg", "image/webp" ];

    if(!allowedFormats.includes(docAvatar.mimetype)){
         return next(new ErrorHandler("File Format Not Supported!", 400))
    }

    const { firstName, lastName, email, phone, password, gender, dob, nic, doctorDepartment} = req.body;

     if(!firstName || !lastName || !email || !phone || !password || !gender || !dob || !nic || !doctorDepartment){
        return next(new ErrorHandler("Please Provide Full Details!", 400))
    }

    const isRegistered = await User.findOne({email});
    if(isRegistered){
        return next(new ErrorHandler(`${isRegistered.role} Already registered with this email!`, 400))
    }

    const cloudinaryResponse = await cloudinary.uploader.upload(docAvatar.tempFilePath);
    if(!cloudinaryResponse || cloudinaryResponse.error){
        console.error("Cloudinary Error:", cloudinaryResponse.error || "Unknown Cloudinary Error");
    }

    const doctor = await User.create({firstName, lastName, email, phone, password, gender, dob, nic,
         doctorDepartment, role:"Doctor", docAvatar:{
            public_id : cloudinaryResponse.public_id,
            url: cloudinaryResponse.secure_url
          }
     });

     resp.status(200).json({
        success:true,
        message:"New Doctor Registered!",
        doctor
     })

})
