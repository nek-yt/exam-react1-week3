import React from 'react'
import Header from './comp/Header'
import SwiperSlide from './comp/SwiperSlide'
import LikeACrud from './comp/LikeACrud'
import Texts from './comp/Texts'
import Contact from './comp/Contact'

export default function Categories() {
  return (
    <div>
      <Header />
      <SwiperSlide />
      <LikeACrud />
      <Texts />
      <Contact />
    </div>
  )
}
