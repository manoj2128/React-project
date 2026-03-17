import { useState } from 'react'

// import Home from './Home'
// import Login from './Pract'
// import About from './About'
import RouterMy from './RouterFolder/MyRouters'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <h1>My About</h1> */}
      {/* {<Home/>} */}
      
     {/* { <About />} */}
     {/* {<Login/>}  */}
     {< RouterMy></RouterMy>}
    </>
  )
}

export default App
