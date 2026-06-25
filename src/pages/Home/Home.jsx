import React from 'react'
import Header from './comp/Header'
import LatestProject from './comp/LatestProject'
import ExpertiseSection from './comp/Expert'
import Quota from './comp/Quota'
import Contact from './comp/Contact'
import ArticlesSection from './comp/Article'
import Test from './comp/Test'
import FAQ from './comp/FAQ'

export default function Home() {
  return (
    <div>
      <Header />
      <LatestProject />
      <ExpertiseSection />
      <Quota />
      <Contact />
      <ArticlesSection />
      <Test />
      <FAQ />
    </div>
  )
}
