import React from 'react'

const Image = ({ img, title, des, imgsize }: any) => {
  return (
    <div >
      <div className="card" style={{ width: '16rem' }}>
        <img src={img} className="card-img-top" alt="..." />
        <div className="card-body">
          <h5 className="card-title">{title}</h5>
          <p className="card-text">{des}</p>
          <a href="#" className="btn btn-primary">Go somewhere</a>
        </div>
      </div>

    </div>

  )
}

export default Image
