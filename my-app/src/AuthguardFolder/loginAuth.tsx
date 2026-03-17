import { Navigate, Outlet } from "react-router-dom"

function LoginAuthgourd(){
    const loginpath=!localStorage.getItem('refresh')
    return(
        <>
        {loginpath? <Outlet></Outlet>: <Navigate to='/home' />}
        
        </>
    )
}
export default LoginAuthgourd