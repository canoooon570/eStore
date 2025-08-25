// import React, { useEffect, useState } from 'react'
// import axios from 'axios';

// function Music() {
//     const [music, setMusic] = useState([])

//     const getMusic = async () => {
//         try {
//             const url = "https://api.restful-api.dev/objects";
//             const response = await axios.get(url, {
//                 headers: {
//                     "Content-Type": "application/json",
//                     "Access-Control-Allow-Origin": "http://localhost:5173"
//                 }
//             });
//             setMusic(response.data)
//         } catch (error) {
//             console.log("could not fetch music brainz")
//         }
//     }
//     useEffect(() => {
//         getMusic();
//     }, [])

//     console.log(music)

//     return (
//         <div>
//             <h1>Electronic Lists</h1>
//             {music.map((Item) => (
//                 <div key={item.id}>
//                     <div>{item.name}</div>
//                     <div>
//                         {item.data ?
//                             <div>
//                                 {Object.entries(Item.data).map(([key, value]) => (
//                                     <div key={key}>
//                                         {key}: {value}
//                                     </div>
//                                 ))}
//                             </div>
//                 ) : (
//                         <div></div>  
//                 )}

//                     </div>
//                 </div>
//             ))}
//         </div>
//     )
// }

// export default Music
