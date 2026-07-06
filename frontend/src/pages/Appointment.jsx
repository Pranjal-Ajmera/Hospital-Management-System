import AppointmentForm from "../components/AppointmentForm"
import Hero from "../components/Hero"



const Appointment = () => {
  return (
    <div>
      <Hero title={"Shedule Your Appointment | SmartCare Medical Institute"} 
        imageUrl={"/images/appointment.png"}/>
      <AppointmentForm/>
    </div>
  )
}

export default Appointment