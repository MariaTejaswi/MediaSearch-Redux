import React from 'react'
import { useDispatch } from 'react-redux'
import { addCollection, addedToast, removeToast } from '../redux/features/collectionSlice'

const ResultCard = ({ item }) => {

    const dispatch = useDispatch()

    const addToCollection = (item)=>{
        dispatch(addCollection(item))
        dispatch(addedToast())
    }

  return (
    <div className='w-[18vw] h-80 bg-white rounded-xl overflow-hidden relative'>
         <a target='_blank' className='h-full' href={item.url}>
            {item.type == 'photo'? <img className='h-full w-full object-cover object-center' src={item.src} alt="" />:''}
            {item.type == 'video'? <video className='h-full w-full object-cover object-center' autoPlay loop muted src={item.src}></video>:''}
         </a>
        <div id='bottom' className=' w-full py-3 px-4 gap-3 absolute bottom-0 text-white'>
            <h2 className='text-xl font-semibold capitalize'>{item.title}</h2>
            <button onClick={()=>{
                addToCollection(item)
            }} className='bg-indigo-600 active:scale-95 text-white rounded px-3 py-1 cursor-pointer font-medium'>
                Save
            </button>
        </div>
    </div>
  )
}

export default ResultCard