// import axios from 'axios';
// import React, { useEffect, useState } from 'react'

// const Prod2 = () => {
//     const [products, setProducts] = useState([]);

//     const baseUrl = "https://fakestoreapi.com/products";
//     const fetchProduct = async () => {
//         try {

//             const response = await axios.get(baseUrl);
//             setProducts(response.data);
//         } catch (error) {
//             console.log("Error fetching products:", error);
//         }
//     }
//     useEffect(() => {
//         fetchProduct();
//     }, []);
//     console.log(products)

//     return (
//         <div>
//             <h1 className='text-center font-bold text-2xl'>product 2</h1>
//             <div className='grid grid-cols-12 gap-6 bg-blue-950 '>

//                 {products.map((item) => (
//                     <div key={item.id} className='col-span-4 bg-green-600 rounded-2xl p-4 shadow-md items-center gap-2'>
//                         <h2 className='font-bold text-lg text-blue-50'>{item.title}</h2>
//                         <img src={item.image} alt={item.title} className='w-20 h-20' />
//                         <p className='  text-blue-50 font-semibold py-4 w-52 text-center items-center'></p>
//                         <span className='font-bold items-center justify-center'> Price: ${item.price}</span>
//                         <div>
//                             {products.rating ? (
//                                 <div>
//                                     {Object.entries(products.rating).map(([key, value]) => (
//                                         <span key={key} className='text-yellow-400'> {value}:[{key}]</span>
//                                     ))}
//                                 </div>
//                             ) : (
//                                 <div>No rating found</div>
//                             )}
//                         </div>
//                              <p className='mt-2 font-semibold text-shadow-orange-900'>{products.category}</p>
//                         <p className='mt-2'>{item.description.slice(0, 150)} ...</p>
//                         <div>
//                             <button className='bg-lime-900 text-black py-2 px-4 rounded'>
//                                 Add to cart

//                             </button>
//                             <button className='py-2 px-4 rounded bg-purple-950'>
//                                 Remove
//                             </button>
//                         </div>



//                     </div>

//                 ))}
//             </div>
//         </div >
//     )
// }

// export default Prod2
