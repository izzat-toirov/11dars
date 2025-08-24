import React from 'react'
import { SERVICE } from '../../static'
import "./Services.scss"
import img from "../../assets/IMAGE (3).svg"
import img2 from "../../assets/IMAGE (4).svg"
import img3 from "../../assets/IMAGE (5).svg"

const Services = () => {
  return (
    <section className="services">
        <div className="container">
            <h3 className="title">Services</h3>
            <h2 className="title__description">Design that solves problems, one product at a time.</h2>
            <div className="services-wrapper">
                <div className="services-card">
                    <div className="services-card__image">
                        <img src={img} alt="" />
                    </div>
                    <div className="services-card__body">
                        <h3>What I can do for you</h3>
                        <p>Faster, better products that your users love. Here's all the services I provide:</p>
                        <ul>
                            {
                                SERVICE?.map((item, index)=> {
                                    return <li key={index}>
                                        <a href="#">
                                            <span>{item}</span>
                                        </a>
                                    </li>
                                })
                            }
                        </ul>
                    </div>
                </div>
                <div className="services-card">
                    <div className="services-card__image">
                        <img src={img2} alt="" />
                    </div>
                    <div className="services-card__body">
                        <h3>What I can do for you</h3>
                        <p>Faster, better products that your users love. Here's all the services I provide:</p>
                        <ul>
                            {
                                SERVICE?.map((item, index)=> {
                                    return <li key={index}>
                                        <a href="#">
                                            <span>{item}</span>
                                        </a>
                                    </li>
                                })
                            }
                        </ul>
                    </div>
                </div>
                <div className="services-card">
                    <div className="services-card__image">
                        <img src={img3} alt="" />
                    </div>
                    <div className="services-card__body">
                        <h3>What I can do for you</h3>
                        <p>Faster, better products that your users love. Here's all the services I provide:</p>
                        <ul>
                            {
                                SERVICE?.map((item, index)=> {
                                    return <li key={index}>
                                        <a href="#">
                                            <span>{item}</span>
                                        </a>
                                    </li>
                                })
                            }
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Services