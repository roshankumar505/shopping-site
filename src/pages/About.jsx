import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsletterBox from '../components/NewsletterBox'

const About = () => {
  return (
    <div>

      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'}/>

      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt=''/>
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
        <p>Welcome to our E-Commerce platform, your one-stop destination for quality products at affordable prices. We are committed to providing customers with a seamless online shopping experience, offering a wide range of products including electronics, fashion, home essentials, and more. Our goal is to make shopping easy, convenient, and accessible for everyone through a user-friendly interface and secure payment options.</p>
        <p>At our core, we value customer satisfaction and strive to exceed expectations with every purchase. We work closely with trusted suppliers to ensure that our products meet high standards of quality and reliability. Our dedicated customer support team is always ready to assist you with any inquiries or concerns, ensuring that your shopping experience is smooth and enjoyable.</p>
        <b className='text-gray-800'>Our Mission</b>
        <p>To revolutionize the way people shop online by  providing an unparalleled shopping experience that combines quality, affordability, and convenience.</p>
        </div>
      </div>
      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'}/>

      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Quality Assurance:</b>
          <p className='text-gray-600'>All our products undergo rigorous quality checks to ensure they meet our high standards.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Convenience:</b>
          <p className='text-gray-600'>Shop anytime, anywhere with our user-friendly interface and fast delivery options.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <b>Exceptional Customer Service:</b>
          <p className='text-gray-600'>Our dedicated customer support team is always ready to assist you with any inquiries or concerns.</p>
        </div>
      </div>

      <NewsletterBox/>
      
    </div>
  )
}

export default About
