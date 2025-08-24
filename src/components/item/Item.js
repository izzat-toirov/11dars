import React from 'react'
import img from "../../assets/Frame.svg"
import "./Item.scss"

const Item = () => {
  return (
    <section className="item">
        <div className="container">
            <h3>Trusted by</h3>
            <div className="item-wrapper">
                <img src={img} alt="" />
            </div>
        </div>
    </section>
  )
}

export default Item