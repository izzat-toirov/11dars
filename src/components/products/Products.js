import React from 'react'
import img from "../../assets/IMAGE (5).png"
import "./Products.scss"



const Products = () => {
  return (
    <section className="products">
        <div className="container">
            <div className="products-wrapper">
                <div className="products-card">
                <div className="products-card__body">
                    <h3>I design products</h3>
                    <b>that delight and inspire people.</b>
                    <p>Hi! I’m Jake, a product designer based in Berlin. I create user-friendly interfaces for fast-growing startups.</p>
                    <button>Book a call</button>
                    <button className='down'>Download CV</button>
                </div>
                <div className="products-card__image">
                    <img src={img} alt="" />
                </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Products