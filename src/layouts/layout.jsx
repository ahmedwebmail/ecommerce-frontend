import AppNav from "../components/navbar-component.jsx"
import Footer from "../components/footer-component.jsx"

const Layout = (props)=>{

  return (
    <>
      <AppNav/>
        {props.children}
      <Footer/>
    </>
  )
}

export default Layout
