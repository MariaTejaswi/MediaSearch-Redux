import React, { useState } from 'react'
import {useDispatch} from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'


const SeachBar = () => {

  const [text, setText] = useState('')

  const dispatch = useDispatch()
  
  const submitHandler =(e)=>{
    e.preventDefault()
    // console.log(text);
    dispatch(setQuery(text))

    setText('')
  }

  return (
    <div>
      <form onSubmit={(e)=>{
          submitHandler(e)
        }} className='flex bg-(--c1) p-10 gap-5'>
          <input 
          value={text}
          onChange={(e)=>{
            setText(e.target.value);
          }}
          required 
          className='border-2 px-4 py-2 text-md rounded-2xl outline-none' type="text" placeholder='search anything...' />
          <button className='active:scale-95 cursor-pointer border-2 px-4 py-2 text-md rounded-2xl outline-none'>Search</button>
      </form>
    </div>
  )
}

export default SeachBar
