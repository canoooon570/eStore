import Navbar from "./components/Navbar"
import Hero from './components/Hero'
import Services from "./components/Services"
import Products from "./components/products"

let Home = () => {
    return (
        <div>
            <h1 className='bg-green-900 text-white'>Welcome to my estore</h1>
            <Navbar/>
            {/* <Hero/> */}
            <Services/>
            <Products/>
        </div>
    )
}
export default Home