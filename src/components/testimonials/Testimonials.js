import React from 'react'
import "./Testimonials.scss"
import img from "../../assets/IMAGE (8).png"
import img2 from "../../assets/IMAGE (6).svg"
import { ChevronLeft, ChevronRight } from 'lucide-react'


const Testimonials = () => {
  return (
    <section className="testimonials">
        <div className="container">
            <div className="message">
                <h3 className="title">Testimonials</h3>
                <h2 className="title__description">Word on the street</h2>
                <div className="testimonials-wrapper">
                    <div className="testimonials-wrapper__image">
                        <img src={img} alt="" />
                    </div>
                    <div className="testimonials-wrapper__body">
                        <img src={img2} alt="" />
                        <b>Jade helped us build a software so intuitive that it didn't need a walkthrough. He solved complex problems with brilliant design.</b>
                        <div className="btn">
                            <div className="author">
                                <h4>John Frankin</h4>
                                <p>Founder, Double Bunch</p>
                            </div>
                            <div className="arrows">
                                <button><ChevronLeft /></button>
                                <button><ChevronRight /></button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Testimonials