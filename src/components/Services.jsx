import { Headset, Percent, PiggyBank, Truck } from "lucide-react"
import { useEffect } from "react"
import  Aos from 'aos'
import 'aos/dist/aos.css'

const Services = () => {
    useEffect(()=>{
        Aos.init({
            duration:1000,
            delay:50
        }); 

        
    },[])
    return (
        <div className="bg-gray-100">
            <div className=" grid grid-cols-12 mx-10 gap-5 py-8">
                <div data-aos="zoom-in" className="col-span-12 md:col-span-6 lg:col-span-3 flex flex-col items-center p-3 text-gray-600">
                    <Truck  className="hover:text-blue-800 my-5" size={36}/>
                    <h2 className="text-x1 mb-3">Free Shipping</h2>
                    <p className="text-center">Nulla sit morbi vestibulum eros duis amet, consectetur vitae lacus. Ut quis tempor felis sed nunc viverra.</p>
                </div>
                <div data-aos="zoom-in" className="col-span-12 md:col-span-6 lg:col-span-3 flex flex-col items-center p-3  text-gray-600">
                    <PiggyBank className="hover:text-blue-800 my-5" size={36}/>
                    <h2 className="text-x1 mb-3">Money Back Guarantee </h2>
                    <p className="text-center">Nullam gravida felis ac nunc tincidunt, sed malesuada justo pulvinar. Vestibulum nec diam vitae eros.</p>
                </div>
                <div data-aos="zoom-in" className="col-span-12 md:col-span-6 lg:col-span-3 flex flex-col items-center p-3  text-gray-600">
                    <Percent className="hover:text-blue-800 my-5" size={36} />
                    <h2 className="text-x1 mb-3">Discount Offers</h2>
                    <p className="text-center">Nulla ipsum nisi vel adipiscing amet, dignissim consectetur ornare. Vestibulum quis posuere elit auctor.</p>
                </div>
                <div data-aos="zoom-in" className="col-span-12 md:col-span-6 lg:col-span-3 flex flex-col items-center p-3  text-gray-600">
                    <Headset className="hover:text-blue-800 my-5" size={36} />
                    <h2 className="text-x1 mb-3">24/7 Support</h2>
                    <p className="text-center">Ipsum dolor amet sit consectetur adipiscing, nullam vitae euismod tempor nunc felis vestibulum ornare.</p>
                </div>
            </div>
        </div>
    )
}
export default Services