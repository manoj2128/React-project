import { useState } from "react"
import Child from "./Child"
import './Parent.css'
import { text } from "@fortawesome/fontawesome-svg-core"

function Parent() {
    const [data, setData] = useState('Hello')
    const [myData, setmyData] = useState(['Person 1', 'Person 2', 'Person 3', 'Person 4', 'Person 5'])

    const [img, setimg] = useState([
        {
            name: 'Product 1',
            Image: 'https://media.istockphoto.com/id/1457979959/photo/snack-junk-fast-food-on-table-in-restaurant-soup-sauce-ornament-grill-hamburger-french-fries.jpg?s=612x612&w=0&k=20&c=QbFk2SfDb-7oK5Wo9dKmzFGNoi-h8HVEdOYWZbIjffo='
            , sell: 200,
            proValue: 300
        },
        {
            name: 'Product 2',
            Image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZSVmbqNaXjlCaIJCPdPRSmEv5PB_vKHdqZQ&s'
            , sell: 200,
            proValue: 300
        },
        {
            name: 'Product 3',
            Image: ' https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScdSHH9hfFNihPWZXIBHv-_E17PEq5ar14vw&s'
            , sell: 200,
            proValue: 300
        },
        {
            name: 'Product 4',
            Image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgDQOZ7tboDC7R148BdGwIrrzSkMY6gyURVw&s'
            , sell: 200,
            proValue: 300
        }

    ])
    return (
        <>
            <h1>parent</h1>
            {
                myData.map((value, index) => {
                    return (
                        <p className={`${value == 'Person 3' ? 'text-danger' : ''}`} key={index}> {value}{value == 'Person 5' ? '*' : ''} </p>

                    )



                }
                )
            }
            <div style={{display:'flex', gap:'10px'} }> 

            <div className="container mt-4">
  <div className="row g-4">
    {img.map((item, index) => (
      <div className="col-md-4" key={index}>
        <div className="card shadow-lg border-0 h-100 product-card">
          
          <img
            src={item.Image}
            className="card-img-top"
            alt={item.name}
            style={{ height: "200px", objectFit: "cover" }}
          />

          <div className="card-body text-center">
            <h5 className="card-title fw-bold">{item.name}</h5>

            <div className="d-flex justify-content-between mt-3 px-2">
              <span className="badge bg-success fs-6">
                Sell: {item.sell}
              </span>

              <span className="text-primary fw-bold fs-5">
                ₹ {item.proValue}
              </span>
            </div>

            <button className="btn btn-dark w-100 mt-3">
              Add to Cart
            </button>
          </div>

        </div>
      </div>
    ))}


  </div>
</div>
             </div>
            <div >
                {
                    
                }
                <Child userName={data}></Child>
            </div>
        </>

    ) 
}
export default Parent

// import React from 'react'
// import Image from './Image'
// import img1 from './assets/image/O.jfif'
// import img2 from './assets/image/N.jfif'
// import img3 from './assets/image/M.jfif'



// const Parent = () => {
//   return (
//     <div className='d-flex '>
//       <Image img={img1} title='Letter'des='Style image O 'imgsize={200} />
//       <Image img={img2} title='Letter'des='Style image N 'imgsize={400} />
//       <Image img={img3} title='Letter'des='Style image N 'imgsize={200} />

//     </div>
//   )
// }

// export default Parent
