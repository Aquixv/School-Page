import React from 'react'
import './Contact.css'
import msg_icon from '../assets/msg-icon.png'
import mail_icon from '../assets/mail.png'
import phone_icon from '../assets/phone.png'
import location_icon from '../assets/location.png'
const Contact = () => {
  return (
    <>
    <div className='contact'>
      <div className="contact-col">
        <h3>Shoot us a message <img src={msg_icon} alt="message" /></h3>
        <p>Feel free to reach out through our contact form or find our contact information below. 
          Your feedback, questions, and suggestions are important to us as we strive to provide
           exceptional service to our university community.</p>
           <ul>
            <li> <img src={phone_icon} alt="" />Phone: +1 123-456-7890</li>
           <li><img src={mail_icon} alt="" />Email: Contact@Edusity.com</li>
           <li><img src={location_icon} alt="" />Address: 77 Massachusetts Ave, Cambridge, MA 02139, United States</li>
           </ul>
      </div>
      <div className="contact-col">
        <form>
          <label>Your name</label>
          <input type="text" name='name' placeholder='Enter your name' required/>
          <label>Phone Number</label>
          <input type="tel" name='phone' placeholder='Enter your number'/>
          <label>Write your message here</label>
          <textarea name="message" rows ='6' placeholder='Enter your message' required></textarea>
          <button type='submit' className='btn dark-btn'>Submit</button>
        </form>
      </div>
    </div>
  </>
  )
}

export default Contact