import React from 'react'
import './About.css'
import about_img from '../../assets/about.png';
import play_icon from '../../assets/play-icon.png'

const About = ({setPlayState}) => {
  return (
    <div className='about'>
        <div className="about-left">
            <img src={about_img} alt="" className='about-img' />
             <img src={play_icon} alt="" className='play-icon' onClick={()=>setPlayState(true)} />
        </div>
        <div className="about-right">
            <h3>ABOUT UNIVERSITY</h3>
            <h2>Nuturing Tomorrow's Leaders Today</h2>
           <p>
            Our university is dedicated to delivering high-quality education that combines academic excellence with practical learning. We focus on building a strong foundation of knowledge, innovation, and ethical values, ensuring that students develop both personally and professionally in a supportive academic environment.
            </p>

            <p>
            With highly qualified and experienced faculty members, modern infrastructure, and industry-relevant curriculum, we provide an engaging and inclusive learning atmosphere. We actively encourage research, creativity, collaboration, and critical thinking to prepare students for the demands of a competitive and ever-evolving global landscape.
            </p>

            <p>
            Our mission is to develop responsible, skilled, and confident graduates who are capable of making meaningful contributions to society. Through holistic education, leadership development, community engagement, and a strong commitment to lifelong learning, we empower students to achieve long-term success and create positive change in the world.
            </p>
        </div>
    </div>
  )
}

export default About