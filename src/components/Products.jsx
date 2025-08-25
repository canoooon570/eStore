import Aos from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css"; 
const items = [
    {
        id: 1,
        image: <img src="/images/product-f-1.webp" alt="product1" />,
        name: "Ladies ware",
        count: 12
    },
    {
        id: 2,
        image: <img src="/images/product-10.webp" alt="product2" />,
        name: "T-shirt",
        count: 4
    },
    {
        id: 3,
        image: <img src="/images/product-m-1.webp" alt="product3" />,
        name: "offfice wear",
        count: 11
    },
    {
        id: 4,
        image: <img src="/images/product-5-variant.webp" alt="product5" />,
        name: "Ladies bag",
        count: 7
    },
    {
        id: 5,
        image: <img src="/images/product-2.webp" alt="product5" />,
        name: "wooden chair",
        count: 12
    },
    {
        id: 6,
        image: <img src="/images/product-6.webp" alt="product6" />,
        name: "back pack",
        count: 2
    },
    {
        id: 7,
        image: <img src="/images/product-9-variant.webp" alt="product6" />,
        name: "Tote Bag",
        count: 2
    }, {
        id: 8,
        image: <img src="/images/product-11-variant.webp" alt="product6" />,
        name: "sneakers",
        count: 2
    }

]
let Products = () => {
    useEffect(() => {
        Aos.init({
            duration: 1000,
            delay: 50
        });
    }, [])
    var settings = {
    dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: true
  };
    return (
        <div> 
            <h1 className='text-center text font-bold p-6 text-blue-500'>Available products are listed here</h1>
            {/* <div className="grid gap-5 grid-cols-12 "> */}
            <Slider {...settings}>
            
                {
                    items.map(items => (
                        <div key={items.id} data-aos="zoom-in-up" className=" bg-gray-100 text-center rounded-lg">
                            <div>{items.image}</div>
                            <div className="text-blue-400 font-bold">{items.name}</div>
                            <div>{items.count} Products</div>
                        </div>
                    ))
                }
            {/* </div> */}
            </Slider>
           {/* <PauseOnHover/> */}
        </div>
    )
}
export default Products



function PauseOnHover() {
  var settings = {
    dots: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover: true
  };
  return (
    <div className="slider-container">
      <Slider {...settings}>
        <div>
          <h3>1</h3>
          <img src="" alt="" />
        </div>
        <div>
          <h3>2</h3>
        </div>
        <div>
          <h3>3</h3>
        </div>
        <div>
          <h3>4</h3>
        </div>
        <div>
          <h3>5</h3>
        </div>
        <div>
          <h3>6</h3>
        </div>
      </Slider>
    </div>
  );
}
