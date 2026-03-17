import { useState } from "react"
import './Styles/Home.css'
function Count() {
    const [Counts, setcounts] = useState(0)
    const [errormsg1, seterrormsg1] = useState(false)
    const [errormsg2, seterrormsg2] = useState(false)

    // const [color, setcolor] = useState(0)


    const ErrorTimeOut = () => {
        setTimeout(() => {
            seterrormsg1(false)
        }, 3000)
    }
    const ErrorTimeOuts = () => {
        setTimeout(() => {
            seterrormsg2(false)
        }, 3000)
    }
    const Countfun = (Count: any) => {
        if (Count == 1) {
            if (Counts < 30) {
                setcounts(Counts + 1)
            }
            else {
                seterrormsg1(true)
                ErrorTimeOut()

            }
        }

        else if (Count == 2) {
            if (Counts > 0) {
                setcounts(Counts - 1)

            }
            else {
                seterrormsg2(true)
                ErrorTimeOuts()
            }
        }
        else if (Count == 3) {
            setcounts(0)
        }
        else if (Count == 4) {
            if (Counts < 30 && (Counts + 5) <= 30) {
                setcounts(Counts + 5)

            }
            else {
                seterrormsg1(true)
                ErrorTimeOut()
            }

        }
        else if (Count == 5 && (Counts - 5) >=0) {
            if (Counts > 0 ){
                setcounts(Counts - 0)
        }

            else {
                seterrormsg2(true)
                ErrorTimeOuts()
            }
        }

    }
    return (

        <>
            <h1 >Count : <button className="btns"><h1 style={{ fontSize: '30px' }}>{Counts} </h1></button></h1>

            <div className="d-flex gap-1 p-1">
                <button onClick={() => Countfun(2)} type="button" className="btn btn-primary" style={{ padding: '10px' }}>-1</button>
                <button onClick={() => Countfun(4)} type="button" className="btn btn-danger" style={{ padding: '10px' }}>+5</button>

                <button onClick={() => Countfun(3)} type="button" className="btn btn-success" style={{ padding: '10px' }}>Reset</button>
                <button onClick={() => Countfun(1)} type="button" className="btn btn-primary" style={{ padding: '10px' }}>+1</button>

                <button onClick={() => Countfun(5)} type="button" className="btn btn-danger" style={{ padding: '10px' }}>-5</button>
            </div>
            <h3 style={{ color: 'red' }}>{errormsg2 && 'Minimum Limit 0'}  </h3>
            <h3 style={{ color: 'red' }}>{errormsg1 && 'Limit Reached 30'}  </h3>
        </>

    )
}
export default Count