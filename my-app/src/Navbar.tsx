
import { faFaceLaugh, faFaceLaughBeam, faFaceLaughSquint, faFaceLaughWink, faFaceMehBlank, faFaceRollingEyes, faFaceSmileWink } from '@fortawesome/free-solid-svg-icons';
import './nav.css'
import { useEffect, useState } from 'react'
import { Link, Outlet, Route, useLocation, useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import * as reactFontawesome from "@fortawesome/react-fontawesome";
import * as freeSolidSvgIcons from "@fortawesome/free-solid-svg-icons";

function Navbar() {
    const weburl = useLocation()
    console.log(weburl);

    const [currentUrl, setcurrentUrl] = useState(weburl.pathname.split('/').filter(Boolean)[0])

    const urlfun = () => {
        setcurrentUrl(weburl.pathname.split('/').filter(Boolean)[0])
    }


    useEffect(() => {
        urlfun()
    }, [])

    const route = useNavigate();
    const navfun = (action: any) => {



        if (action == 1) {
            route('/home')
            setcurrentUrl('home')
        }
        else if (action == 2) {
            route('/about')
            setcurrentUrl('about')
        }
        else if (action == 3) {
            route('/work')
            setcurrentUrl('work')
        }
        else if (action == 4) {
            route('/Count')
            setcurrentUrl('Count')

        }
        else if (action == 5) {
            route('/Parent')
            setcurrentUrl('Parent')

        }
        else if (action == 7) {
            route('/myhooks')
            setcurrentUrl('myhooks')

        }
        else if (action == 6) {
            route('/Class')
            setcurrentUrl('Class')

        }
          else if (action == 8) {
            route('/Api')
            setcurrentUrl('Api')

        }

        else {
            localStorage.removeItem('refresh')
            route('/login')
        }
        console.log(weburl);

    }

    return (


        <div className='d-flex contain'>
            <div className="wordbox d-flex gap-3">
                <div className="word ">
                    <span><FontAwesomeIcon icon={faFaceLaugh} /></span>
                    <span><FontAwesomeIcon icon={faFaceLaughBeam} /></span>
                    <span><FontAwesomeIcon icon={faFaceLaughSquint} /></span>
                    <span><FontAwesomeIcon icon={faFaceRollingEyes} /></span>
                    <span><FontAwesomeIcon icon={faFaceLaughWink} /></span>
                    <span><FontAwesomeIcon icon={faFaceMehBlank} /></span>


                </div>
                <div className="word-2">
                    <span><FontAwesomeIcon icon={faFaceMehBlank} /></span>
                    <span><FontAwesomeIcon icon={faFaceLaughWink} /></span>
                    <span><FontAwesomeIcon icon={faFaceRollingEyes} /></span>
                    <span><FontAwesomeIcon icon={faFaceLaughSquint} /></span>
                    <span><FontAwesomeIcon icon={faFaceLaughBeam} /></span>
                    <span><FontAwesomeIcon icon={faFaceLaugh} /></span>



                </div>
            </div>

            <div className='contain2'>
                <nav className="navbar navbar-expand-lg bg-dark ">
                    <div className="container-fluid">
                        <a className="navbar-brand text-light  fs   -5"><FontAwesomeIcon icon={faFaceSmileWink} /></a>
                        <button className="navbar-toggler bg-light text-light" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon  text-light"></span>
                        </button>
                        <div className="collapse navbar-collapse  " id="navbarNav">
                            <ul className="navbar-nav   fw-bold fs-5 ">
                                <li className="nav-item ">

                                    <a className={`nav-link active  text-light  navi  ${currentUrl == 'home' && 'Navbr'}`} aria-current="page" onClick={() => navfun(1)} style={{ cursor: 'pointer' }}>Home</a>

                                </li>
                                <li className="nav-item">

                                    <a className={`nav-link text-light navi ${currentUrl == 'about' && 'Navbr'}`} onClick={() => navfun(2)} style={{ cursor: 'pointer' }}>About</a>

                                </li>
                                <li className="nav-item">

                                    <a className={`nav-link text-light navi ${currentUrl == 'work' && 'Navbr'}`} onClick={() => navfun(3)} style={{ cursor: 'pointer' }}>Work</a>

                                </li>
                                <li className="nav-item">

                                    <a className={`nav-link text-light navi ${currentUrl == 'Count' && 'Navbr'}`} onClick={() => navfun(4)} style={{ cursor: 'pointer' }}>Count</a>

                                </li>
                                <li className="nav-item">

                                    <a className={`nav-link text-light navi ${currentUrl == 'Parent' && 'Navbr'}`} onClick={() => navfun(5)} style={{ cursor: 'pointer' }}>Parent</a>

                                </li>
                                <li className="nav-item">

                                    <a className={`nav-link text-light navi ${currentUrl == 'Class' && 'Navbr'}`} onClick={() => navfun(6)} style={{ cursor: 'pointer' }}>Class</a>

                                </li>
                                <li className="nav-item">

                                    <a className={`nav-link text-light navi ${currentUrl == 'myhooks' && 'Navbr'}`} onClick={() => navfun(7)} style={{ cursor: 'pointer' }}>Hooks</a>

                                </li>
                                    <li className="nav-item">

                                    <a className={`nav-link text-light navi ${currentUrl == 'Api' && 'Navbr'}`} onClick={() => navfun(8)} style={{ cursor: 'pointer' }}>Api</a>

                                </li>

                                <li className="nav-item ">

                                    <a className="nav-link text-light" onClick={() => navfun(9)} style={{ cursor: 'pointer' }}>Log out</a>

                                </li>
                                {/* <li className="nav-item">
                                <a className="nav-link disabled">Disabled</a>
                            </li> */}
                            </ul>

                        </div>
                    </div>
                </nav>

                <div className='m-4'>
                    <Outlet></Outlet>

                </div>
            </div>
        </div>


    )
}
export default Navbar