import Biography from "../components/Biography"
import Departments from "../components/Departments"
import Hero from "../components/Hero"
import MessageForm from "../components/MessageForm"

const Home = () => {
  return (
    <>
        <Hero 
            title={"Welcome to SmartCare Medical Institute | Your trusted HealthCare Provider"} 
            imageUrl={"/images/hero.png"}
        />
        <Biography imageUrl={"/images/about.png"} />
        <Departments/>
        <MessageForm/>

    </>
  )
}

export default Home