import React from "react"
import "./scss/custom.scss"

import Navbar from "./navbar"
import Footer from "./footer"

const Layout = ({ children }) => {
  return (
    <div>
      <a className="sr-only sr-only-focusable" href="#content">Skip to main content</a>
      <Navbar />
      <main className="page-container" id="content">
        {children}
      </main>
      <Footer />      
    </div>
  )
}

export default Layout
