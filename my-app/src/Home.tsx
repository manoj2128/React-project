    import m from './assets/image/M.jfif'
import a from './assets/image/Alphabet A.jfif'
import n from './assets/image/nn.jfif'
import o from './assets/image/oo.jfif'
import j from './assets/image/Alphabet J.jfif'
// import { faBars, faBell, faStar } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'




import "./Styles/Home.css"
import { faStar } from '@fortawesome/free-solid-svg-icons'
function Home() {
    return (
        <>
            {/* <h1 className='p1' id='mano'>Manoj</h1> */}

            <h2>My Home</h2>
         <FontAwesomeIcon icon={faStar} className='i' />
            <FontAwesomeIcon icon={faStar} className='i' />
            <FontAwesomeIcon icon={faStar} className='i' />
            <FontAwesomeIcon icon={faStar} className='i' />
            <FontAwesomeIcon icon={faStar} className='i' />

            {/* <img src={myImage} alt="" /> */}
            <div className='d-flex flex-wrap'>
                <div className="card" style={{ width: '13rem' }}>
                    <img src={m} className="card-img-top" alt="..." />
                    {/* <div className="card-body">
                        <h5 className="card-title">Card title</h5>
                        <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                        <a href="#" className="btn btn-primary">M</a>
                        <a href="#" className="btn btn-primary">A</a>
                    </div> */}
                </div>

                <div className="card" style={{ width: '13rem' }}>
                    <img src={a} className="card-img-top" alt="..." />
                    {/* <div className="card-body">
                        <h5 className="card-title">Card title</h5>
                        <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                        <a href="#" className="btn btn-primary">A</a>
                        <a href="#" className="btn btn-primary">N</a>
                    </div> */}
                </div>
                <div className="card" style={{ width: '13rem' }}>
                    <img src={n} className="card-img-top" alt="..." />
                    {/* <div className="card-body">
                        <h5 className="card-title">Card title</h5>
                        <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                        <a href="#" className="btn btn-primary">N</a>
                        <a href="#" className="btn btn-primary">O</a>
                    </div> */}
                </div>
                <div className="card" style={{ width: '13rem' }}>
                    <img src={o} className="card-img-top" alt="..." />
                    {/* <div className="card-body">
                        <h5 className="card-title">Card title</h5>
                        <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                        <a href="#" className="btn btn-primary">O</a>
                        <a href="#" className="btn btn-primary">J</a>
                    </div> */}
                </div>
                <div className="card" style={{ width: '13rem' }}>
                    <img src={j} className="card-img-top" alt="..." />
                    {/* <div className="card-body">
                         <h5 className="card-title">Card title</h5>
                         <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
                        <div className='d-flex justify-content-between'>
                            <a href="#" className="btn btn-primary">O</a>
                        </div>
                    </div> */}
                </div>
            </div>


            <p> <button className='btn btn-danger' ><a href="#vi" className='hre'>submit</a></button></p>
        </>
    )
}
export default Home