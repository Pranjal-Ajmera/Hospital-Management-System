import Biography from "../components/Biography"
import Hero from "../components/Hero"

const AboutUs = () => {
  return (
    <>
        <Hero title={"Learn More About Us | SmartCare Medical Institute"} imageUrl={"/images/aboutpage.jpg"}/>
        <Biography imageUrl={"/images/whoweare.jpg"}/>
    </>
  )
}

export default AboutUs