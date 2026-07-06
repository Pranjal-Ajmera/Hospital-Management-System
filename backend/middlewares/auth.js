import { User } from "../models/userSchema.js";
import { catchAsyncErr } from "./catchAsyncErr.js";
import ErrorHandler from "./errorMiddleware.js";
import jwt from "jsonwebtoken"

export const isAdminAuthenticated = catchAsyncErr(async (req, resp, next)=>{
    const token = req.cookies.adminToken;

    if(!token){
        return next(new ErrorHandler("Admin not Authenticated!", 400))
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = await User.findById(decoded.id);

    if(req.user.role !== "Admin"){
        return next(new ErrorHandler(`${req.user.role} not authorized for this resourcces!`, 403))
    }
    next();
})


export const isPatientAuthenticated = catchAsyncErr(async (req, resp, next)=>{
    const token = req.cookies.patientToken;

    if(!token){
        return next(new ErrorHandler("Patient not Authenticated!", 400))
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.user = await User.findById(decoded.id);

    if(req.user.role !== "Patient"){
        return next(new ErrorHandler(`${req.user.role} not authorized for this resourcces!`, 403))
    }
    next();
})