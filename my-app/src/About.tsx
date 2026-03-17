
import { faBars, faBell, faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
// import 'bootstrap/dist/css/bootstrap.min.css'

import { useState } from 'react'
import "./Styles/Home.css"

function About() {
    

    const [state, setState] = useState("Hello")
    const [btnstate, setBtnSate] = useState('Subscribe')
    const [name, setName] = useState(false)


    const myFun = () => {
        alert('My Function')
    }
    const MyState = () => {
        setState('Manoj')
    }
    const nameset = () => {
        name ? setName(false) : setName(true);
    }
    const btnsstate = () => {
        if (btnstate == 'UnSubscribe') {
            setBtnSate('Subscribe')
        }
        else {
            setBtnSate('UnSubscribe')
        }
    }

    return (
        <>
            <FontAwesomeIcon icon={faStar} className='i' />
            <FontAwesomeIcon icon={faStar} className='i' />
            <FontAwesomeIcon icon={faStar} className='i' />
            <FontAwesomeIcon icon={faStar} className='i' />
            <FontAwesomeIcon icon={faStar} className='i' />

            <p>My State Value {state}</p>
            <h1>My About</h1>
            <p>My Status {!name ? 'Manaya' : 'Abino'}</p>
            <div className='d-flex'>
            <button className='btn btn-danger' onClick={() => myFun()}>my btn</button>
            <button className='btn btn-success' onClick={() => MyState()}> MyState</button>
           
            <div className='d-flex bg-danger rounded-5' style={{width:'fit-content'}}>
                 <button className={`btn ${btnstate == 'Subscribe' ? 'btn-success' : 'btn-danger'} `} onClick={() => btnsstate()}>{btnstate}</button>
                {btnstate != 'Subscribe' ? <div className="dropdown">
                    <button className="btn btn-danger dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                        <FontAwesomeIcon icon={faBell} />
                    </button>
                    <ul className="dropdown-menu">
                        <li><a className="dropdown-item" href="#!">Action</a></li>
                        <li><a className="dropdown-item" href="#!">Another action</a></li>
                        <li><a className="dropdown-item" href="#!">Something else here</a></li>
                    </ul>
                </div> : ''}
            </div>
            <button className='btn btn-primary' onClick={() => nameset()}> myStatus</button>
            <FontAwesomeIcon icon={faBars} />
</div>
        </>

    )
}
export default About