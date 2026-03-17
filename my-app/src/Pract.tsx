// import my from'./assets/image/Starry Night Serenity.jfif'
import "./Styles/Home.css"
import { Link, useNavigate } from "react-router-dom"

function Login() {
    const route=useNavigate()
    const myLogin=()=>{
        localStorage.setItem('refresh','2128')
        route('/home')
    }
   
    return (
        <>
            <div className="user-login">
                {/* <img src={my} alt="" /> */}
                <form  className="form"  >
                    <h3 className="login-text">Login</h3>

                    <label htmlFor="email" >Email</label><br />
                    <input type="email"  id="email" name="email"  placeholder="Enter the email" /><br />

                    <label htmlFor="name">Password</label><br />
                    <input type="text" id="name" placeholder="Enter the password" />
                    <div className="chek">
                        <div className="in">
                            <input type="checkbox" />
                            <label htmlFor="">Remember me</label>
                        </div>
                         <p>Forgot Password?</p> 

                    </div>

                    <button className="btn btn-danger " onClick={()=>myLogin()} >Login</button>

                </form>
            </div>
        </>

    )

}
export default Login