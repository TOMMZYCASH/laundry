import Navbar from "./components/navbar"
import Hero from "./Hero"
import Features from "./feature"
import Services from "./serives"
import Footer from "./footer"


export default function page(){
  return(
    <div>
        <Navbar/>
        <Hero/>
        <Features/>
        <Services/>
        <Footer/>
      
        </div>

  )
}