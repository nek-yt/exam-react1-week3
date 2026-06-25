import React from 'react'
import Header from './pages/Header'
import Content from './pages/Content'
import TableRow from './pages/TableRow'
import IMG from './pages/IMG'
import Chalange from './pages/Chalange'
import Contact from '../Home/comp/Contact'
import ArticlesSection from '../Home/comp/Article'

export default function Service() {
  return (
    <div>
      <Header />
      <Content />
      <IMG />
      <Chalange />
      <Contact />
      <TableRow />
      <ArticlesSection />
    </div>
  )
}
