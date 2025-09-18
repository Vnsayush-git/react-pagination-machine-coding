import axios from 'axios';
import React, { useEffect, useState } from 'react'



const App = () => {
  const [page, setpage] = useState(1);
  const [data, setdata] = useState([]);

  const handlePrev= ()=>{
    if(page==1){setpage(1)}
    setpage(page-1)
  }

    const handleNext= ()=>{
   if(page==10){setpage(page)}
    setpage(page+1)
  }

const fetData= async ()=>{
const res= await axios.get(`https://picsum.photos/v2/list?page=${page}&limit=2`);
console.log(res.data);
setdata(res.data)

}

useEffect(() => {
  fetData()
}, [page])


if(data.length==0){
  return <p className='text-center'>loading...</p>
}

  return (
    <div className='p-3'>
      <p className='text-center font-semibold'>Pagination project</p>
      {
        data.map((item, key)=>{
         return <div className='flex flex-row gap-4' key={key}><img src={item.download_url}  
         className='h-[200px] w-[300px] border border-white' />
         </div>
        })
      }

      <div className='flex flex-row justify-center gap-2 mx-auto align-center mt-10'>
        <button className='border-2 border-gray-400 px-2 py-1 rounded hover:bg-[#d32f2f]' onClick={handlePrev}>prev</button>
        
        {Array(10).fill(null).map((item, key)=>{
         return  <button className='border-2 border-gray-400 px-2  rounded hover:bg-[#d32f2f]'
         onClick={()=>setpage(key+1)}
         key={key}>
          {key +1 }
          </button>
        })}
      
        <button className='border-2 border-gray-400 px-2 py-1 rounded hover:bg-[#d32f2f]' onClick={handleNext} >next</button>
      </div>
      </div>
  )
}

export default App