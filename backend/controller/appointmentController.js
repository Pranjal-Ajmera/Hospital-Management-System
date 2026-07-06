import { response } from "express"
import {catchAsyncErr} from "../middlewares/catchAsyncErr.js"
import ErrorHandler from "../middlewares/errorMiddleware.js"
import {Appointment} from "../models/appointmentSchema.js"
import {User} from "../models/userSchema.js"

export const postAppointment = catchAsyncErr(async (req, resp, next)=>{
 const {
    firstName,
    lastName,
    email,
    phone,
    nic,
    dob,
    gender,
    appointment_date ,
    department,
    doctor_firstName, 
    doctor_lastName, 
    hasVisited,
    address,
  } = req.body;

  if(!firstName ||
    !lastName ||
    !email ||
    !phone ||
    !nic ||
    !dob ||
    !gender ||
    !appointment_date ||
    !department ||
    !doctor_firstName || 
    !doctor_lastName ||
    !address)
    {
        return next(new ErrorHandler("Please fill full form" ,400))
    }

    const isConflict = await User.find({
        firstName: doctor_firstName,
        lastName: doctor_lastName,
        role:"Doctor",
        doctorDepartment: department
    })

    if(isConflict.length === 0){
        return next(new ErrorHandler("Doctor not found!" ,400))
    }
    if(isConflict.length > 1){
        return next(new ErrorHandler("Doctors COnflict Please Contact Through Email Or Phone!" ,400))
    }

    const doctorId = isConflict[0]._id;
    const patientId = req.user._id;

    const appointment = await Appointment.create({
        firstName,
        lastName,
        email,
        phone,
        nic,
        dob,
        gender,
        appointment_date ,
        department,
        doctor:{
            firstName: doctor_firstName, 
            lastName: doctor_lastName, 
        },
        hasVisited,
        address,
        doctorId,
        patientId
    })

    resp.status(200).json({
        success: true,
        message:"Appointment Sent Successfully",
        appointment
    })
});


export const getAllAppointments = catchAsyncErr(async(req, resp, next)=>{
    const appointments = await Appointment.find();
    resp.status(200).json({
        success:true,
        appointments
    })
})

export const updateAppointmentStatus = catchAsyncErr(async(req, resp, next)=>{
    const {id} = req.params;
    let appointment = await Appointment.findById(id);
    if(!appointment){
         return next(new ErrorHandler("Appointment not found!" ,404))
    }
    appointment = await Appointment.findByIdAndUpdate(id, req.body, {
        new: true,
        runValidators: true,
        useFindAndModify: false
    })
     resp.status(200).json({
        success:true,
        message:"Appointment Status Updated!",
        appointment
    })
});

export const deleteAppointment = catchAsyncErr(async(req, resp, next)=>{
    const {id} = req.params;
    let appointment = await Appointment.findById(id);
    if(!appointment){
         return next(new ErrorHandler("Appointment not found!" ,404))
    }

    await appointment.deleteOne();
    resp.status(200).json({
        success:true,
        message:"Appointment Deleted!",
    })

})