import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Home from './Home'
import About from './components/About'
import Category from './components/Category'
// import Music from './components/Music'
let Router = ()=>{
    return(
        <BrowserRouter>
           <Routes>
               <Route
                   path='/'
                   element={<Home/>}
               />
           <Route
                   path='/about'
                   element={<About/>}
               />
           <Route
                   path='/category'
                   element={<Category/>}
               />
               {/* <Route
                   path='/music'
                   element={<Music/>}
               /> */}
           </Routes>
        </BrowserRouter>
    )
}
export default Router


