import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setActiveTabs } from '../redux/features/searchSlice'

const Tabs = () => {

    const tabs = ['photos', 'videos']

    const dispatch = useDispatch()

    const activeTabs = useSelector((state)=>state.search.activeTabs)

  return (
    <div className='flex gap-5 p-10'>
        {tabs.map(function(elem,idx){
            return (
            <button 
            className={`${(activeTabs==elem?'bg-blue-700':'bg-gray-600')} transition px-5 py-2 rounded uppercase cursor-pointer active:scale-95`} 
            key={idx}
            onClick={()=>{
                dispatch(setActiveTabs(elem))
            }}>
                 {elem}
            </button>
            )
        })}
    </div>
  )
}

export default Tabs
