import React from 'react'
import img from "../../assets/Vector (1).svg"
import { LISTS } from '../../static'
import "./Header.scss"
import { Heart, Menu, Search, User } from 'lucide-react'

const Header = () => {
  return (
    <header className="header">
        <div className="container">
            <nav className="navbar">
            <img src={img} alt="" />
                <ul className="navbar__lists">
                    {
                        LISTS?.map((item, index) => {
                            return <li key={index}>
                                <a href="#">
                                    <span>{item}</span>
                                </a>
                            </li>
                        })
                    }
                </ul>
                <div className="navbar__menu">
                    <Menu />
                </div>
                <div className="navbar__options">
                    <Search />
                    <Heart />
                    <User />
                </div>
            </nav>
        </div>
    </header>
  )
}

export default Header