import { Route, useNavigate } from "react-router-dom"

function Page(){
const route=useNavigate()
const me=()=>{
    route('/home')
}

    return(
        <>
        <div>
            <h1>Page not found</h1>
            <button className="btn btn-danger" onClick={()=>me()}>Home</button>
        </div>
        </>
    )
}
export default Page 