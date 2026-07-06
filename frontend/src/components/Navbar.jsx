import { useContext, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Context } from "../main"
import axios from "axios";
import { toast } from "react-toastify";
import {GiHamburgerMenu} from "react-icons/gi"

const Navbar = () => {

    const [show, setShow] = useState(false);
    const { isAuthenticated, setIsAuthenticated } = useContext(Context);
    const navigateTo = useNavigate();

    const handleLogout = async()=>{
            await axios.get("http://localhost:4000/api/v1/user/patient/logout", {
                withCredentials:true
            })
            .then((resp)=>{
                toast.success(resp.data.message);
                setIsAuthenticated(false);
            })
            .catch((err)=>{
                toast.error(err.response.data.message);
            });
    };

    const gotoLogin = async()=>{
        navigateTo("/login");
    }

  return (
    <nav className="container">
        <div className="logo">
            <img src="/images/logo.png" alt="logo" className="logo-img"/>
        </div>
        <div className={show ? "navLinks showmenu" :"navLinks"}>
            <div className="links">
                <Link to={"/"} > Home </Link>
                <Link to={"/appointment"} > Appointment </Link>
                <Link to={"/about"} > About Us</Link>
            </div>
            {isAuthenticated
             ? (<button className="logoutBtn btn" onClick={handleLogout}> LOGOUT </button>) 
            : (<button className="logoutBtn btn" onClick={gotoLogin}>LOGIN</button>)
            }
        </div>
        <div className="hamburger" onClick={()=>setShow(!show)}>
            <GiHamburgerMenu/>
        </div>
    </nav>
  )
}

export default Navbar