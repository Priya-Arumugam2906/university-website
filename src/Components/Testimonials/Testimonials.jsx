import React, { useRef } from 'react'
import './Testimonials.css'
import next_icon from '../../assets/next-icon.png';
import back_icon from '../../assets/back-icon.png';
import user_1 from '../../assets/user-1.png';
import user_2 from '../../assets/user-2.png';
import user_3 from '../../assets/user-3.png';
import user_4 from '../../assets/user-4.png';


const Testimonials = () => {

    const slider=useRef();
    let tx = 0;

    const slideForward = ()=>{
        if(tx > -50){
            tx -= 25;
        }
        slider.current.style.transform = `translateX(${tx}%)`;
    }
    const slideBackward = ()=>{
            if(tx < 0){
                tx += 25;
            }
            slider.current.style.transform = `translateX(${tx}%)`;
    }

  return (
    <div className='testimonials'>
        <img src={next_icon} alt="" className="next-btn" onClick={slideForward}/>
        <img src={back_icon} alt="" className="back-btn" onClick={slideBackward}/>
        <div className="slider">
            <ul ref={slider}>
                <li>
                    <div className="slide">
                        <div className="user-info">
                            <img src={user_1} alt="" />
                            <div>
                                <h3>William Jackson 1</h3>
                                <span>Edusity,USA</span>
                            </div>
                        </div>
                        <p>
                            My experience at this university has been truly transformative. The supportive faculty, well-designed curriculum, and hands-on learning opportunities helped me develop strong technical skills, confidence, and a clear direction for my future career.
                        </p>
                    </div>
                </li>
                <li>
                    <div className="slide">
                        <div className="user-info">
                            <img src={user_2} alt="" />
                            <div>
                                <h3>Rahul Verma 2</h3>
                                <span>Edusity,USA</span>
                            </div>
                        </div>
                        <p>
                           The academic environment here encourages continuous learning and innovation. Through interactive classes, research opportunities, and constant guidance from experienced professors, I was able to enhance my knowledge and prepare myself for professional challenges.                     
                        </p>
                    </div>
                </li>
                <li>
                    <div className="slide">
                        <div className="user-info">
                            <img src={user_3} alt="" />
                            <div>
                                <h3>Priya Nair 3</h3>
                                <span>Edusity,USA</span>
                            </div>
                        </div>
                        <p>
                            This university provided me with more than just academic knowledge. The emphasis on practical exposure, leadership activities, and personal development helped me grow into a confident and responsible individual ready to face real-world opportunities.
                        </p>
                    </div>
                </li>
                <li>
                    <div className="slide">
                        <div className="user-info">
                            <img src={user_4} alt="" />
                            <div>
                                <h3>Arjun Patel 4</h3>
                                <span>Edusity,USA</span>
                            </div>
                        </div>
                        <p>
                            The learning culture and campus atmosphere are highly motivating. With access to modern facilities, collaborative projects, and continuous mentorship, the university supported my overall development both academically and personally.
                        </p>
                    </div>
                </li>
                    
                    
                    
               
            </ul>
        </div>

    </div>
  )
}

export default Testimonials