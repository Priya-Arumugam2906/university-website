import React from 'react'
import './Hero.css'
import white_arrow from '../../assets/white-arrow.png'

const  Hero = () => {
  return (
    <div className='hero'>
        <div className="hero-text">
            <h1>We Ensure better education for a better world</h1>
            <p>Empowering students through quality education, innovative teaching, and advanced research.We nurture critical thinking, creativity, and leadership skills.Preparing future leaders to succeed in a global and evolving world.</p>
            <button className="btn dark-btn">Explore More <img src={white_arrow} alt="" /></button>
        </div>
    </div>
  )
}

export default Hero