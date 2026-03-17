import { Navigate, Outlet } from "react-router-dom";

function Authgraurd(){

const userlogin=!!localStorage.getItem('refresh')
    return(
        <>
    {userlogin  ? <Outlet></Outlet>:<Navigate to='/login'/>}


        </>
    )
}
export default Authgraurd