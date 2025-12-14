import React from 'react'
import Cart from './CartIcon'
import { Link } from 'react-router-dom'
import CartIcon from './CartIcon'

function Header() {
  return (
    <header>
      <div className='logo'>MyShop</div>
      <nav>
        <ul>
            <li><Link to='/'>Home</Link></li>
        </ul>
      </nav>
      <CartIcon/>
    </header>
  )
}

export default Header
