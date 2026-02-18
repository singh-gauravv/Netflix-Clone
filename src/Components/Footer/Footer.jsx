import React from 'react'
import './Footer.css'
import youtube_icon from '../../Assets/youtube_icon.png'
import facebook_icon from '../../Assets/facebook_icon.png'
import twitter_icon from '../../Assets/twitter_icon.png'
import instagram_icon from '../../Assets/instagram_icon.png'

const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-icons">
        <img src={youtube_icon} alt="YouTube Icon" />
        <img src={facebook_icon} alt="Facebook Icon" />
        <img src={twitter_icon} alt="Twitter Icon" />
        <img src={instagram_icon} alt="Instagram Icon" />
      </div>
      <ul>
        <li>Audio Description</li>
        <li>Help Centre</li>
        <li>Gift Cards</li>
        <li>Media Centre</li>
        <li>Investor Relations</li>
        <li>Jobs</li>
        <li>Terms of Use</li>
        <li>Privacy</li>
        <li>Legal Notices</li>
        <li>Cookie Preferences</li>
        <li>Corporate Information</li>
        <li>Contact Us</li>
      </ul>
      <p className='copyright-text'>© 1997-2024 Netflix, Inc.</p>
    </div>
  )
}

export default Footer