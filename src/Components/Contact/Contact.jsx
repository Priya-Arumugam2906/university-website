import React from 'react'
import './Contact.css'
import msg_icon from '../../assets/msg-icon.png'
import mail_icon from '../../assets/mail-icon.png'
import phone_icon from '../../assets/phone-icon.png'
import location_icon from '../../assets/location-icon.png'
import white_arrow from '../../assets/white-arrow.png'

const Contact = () => {

    const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "14beb8a5-f630-4284-bf10-99a1784619ca");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
    }
  };


  return (
    <div className='contact'>
        <div className="contact-col">
            <h3>Send us a message <img src={msg_icon} alt="" /></h3>
            <p>
                Have questions about admissions, academic programs, campus facilities, or student life? We are always happy to assist you. Please fill out the contact form with your details and message, and our dedicated team will get back to you as soon as possible with clear and helpful information.
            </p>
            <ul>
                <li > <img src={mail_icon} alt="" />contact@edusityuniversity.edu</li>
                <li><img src={phone_icon} alt="" />+1 123-456-789</li>
                <li> <img src={location_icon} alt="" />
                    Edusity University,<br/>
                    1200 Innovation Drive,<br/>
                    San Jose, CA 95134,<br/>
                    United States
                </li>
            </ul>
        </div>
        <div className="contact-col">
            <form onSubmit={onSubmit}>
                <label >Your Name</label>
                <input type="text" name="name" placeholder='Enter your name' required />
                <label>Phone Number</label>
                <input type="text" name="phone" placeholder='Enter your mobile number' required />
                <label >Write your messages here</label>
                <textarea name="message" rows="6" placeholder='Enter your message' required></textarea>
                <button type='submit' className='btn dark-btn'> Submit now <img src={white_arrow} alt="" /></button>
            </form>
            <span>{result}</span>
        </div>
    </div>
  )
}

export default Contact