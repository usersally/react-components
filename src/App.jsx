import React from 'react'
import './index.css' 
import Name from './components/Name'
import Price from './components/Price'
import Description from './components/Description'
import Image from './components/Image'



export default function App() {
  return (
    <div className="app-container">
        <h2>Your direction for best shopping</h2>
      
      {/* Product Card */}
      <div className="card">
        <Image />
        <Name />
        <Price />
        <Description />

        <div className='btn'>

        <button>add to card</button>
        <button>make purchase</button>

        </div>

      </div>
      


    
    </div>
  )
}
