import { Routes, Route } from "react-router-dom";
import { fetchPhotos, fetchVideos } from "./api/mediaApi";
import HomePage from "./pages/HomePage";
import NavBar from "./components/NavBar";
import CollectionPage from './pages/CollectionPage';
import { ToastContainer } from 'react-toastify';


const App = () => {
  return (
    <div className='min-h-screen w-full bg-gray-950 text-white'>
      {/* <button className='bg-green-600 px-2 m-5'  onClick={ async ()=>{
        const data = await fetchPhotos('dog')
        console.log(data.results);  
      }}>
        GetPhotos 
      </button>

      <button className='bg-green-600 px-2 m-5' onClick={ async ()=>{
        const data = await fetchVideos('dog')
        console.log(data.videos);
      }}>
        GetVideos
      </button> */}

    <NavBar/>
      <Routes>
        <Route path='/' element={<HomePage/>} />
        <Route path='/collection' element={<CollectionPage/>} />
      </Routes>

      <ToastContainer />

    </div>
  )
}

export default App
