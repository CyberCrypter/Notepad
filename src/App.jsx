import React, { useState } from 'react'
import { X } from 'lucide-react';

const App = () => {
  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')
  const [task, setTask] = useState([])
  const submitHandler = (e) => {
    e.preventDefault()
    // console.log(title);
    const copyTask = [...task];

    copyTask.push({title,details})
    setTask(copyTask)
    

    setTitle('')
    setDetails('')
    
  }

  const deleteNote = (idx) => {
    // console.log('Note Deleted');
    const copyTask = [...task];
    copyTask.splice(idx,1)
    setTask(copyTask )

    
    
  }

  
  return (
    <div className='h-screen lg:flex bg-black text-white'>
      
      <form onSubmit={(e)=>{
        submitHandler(e)
      }} className="flex gap-4 lg:w-1/2 flex-col items-start p-10 ">
        <h1 className='text-4xl font-bold'>Add Notes</h1>

          <input 
          type="text" 
          placeholder='Enter notes heading...' 
          className='px-5 py-2 font-medium w-full border-2 outline-none rounded'
          value={title}
          onChange={(e)=>{setTitle(e.target.value)}}
        />
        <textarea 
          type='text' 
          className='px-5 h-20 w-full font-medium py-2 border-2 outline-none rounded'
          placeholder='Enter your details'
          value={details}
          onChange={(e)=>{setDetails(e.target.value)}}

        />
        <button 
        className='bg-white active:scale-95 font-medium  w-full outline-none text-black px-5 py-2 rounded cursor-pointer'
        
        >
          Add Notes</button>
        {/* <img  className='rotate-y-180 h-52' src="https://static.vecteezy.com/system/resources/thumbnails/049/578/155/small_2x/a-black-and-white-drawing-of-a-man-writing-png.png" alt="" /> */}
      </form>
      <div className=' lg:w-1/2 lg:border-l-2 p-10'>
        <h1 className='text-4xl font-bold'>Your Notes</h1>
        <div className='flex flex-wrap items-start justify-start gap-5 mt-6 h-[90%] overflow-auto'>
          {task.map(function(elem, idx){
            return <div key={idx} className="relative h-52 w-40 rounded-2xl text-black py-6 px-4 bg-cover bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSf3bUzcfjXEgpNynCGXAL2naN49al7QDepIQ&s')]">
              <h2 onClick={()=>{deleteNote(idx)}} className='cursor-pointer absolute top-1 right-1 bg-red-500 p-1 rounded-full text-xs'><X size={16} strokeWidth={2.75}/></h2>
              <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
              <p className='mt-4 leading-tight font-medium text-gray-600'>{elem.details}</p>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

export default App