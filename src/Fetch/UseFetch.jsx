import React, { useEffect, useState } from 'react'

function UseFetch(props) {

    const [data, setData]=useState([]);
    const [loading, setLoading]=useState(true);
    const [error, setError]=useState(null);

    useEffect(()=>{
        fetch(props.url)
        .then(res=>{
            if(!res.ok){
                throw new Error("Network Response was not Ok.");
            }
            return res.json();
        })
        .then(data=>setData(data))
        .catch(err=>setError(err.message))
        .finally(()=>setLoading(false))
    },[props.url])

    if(loading){
        return(
            <div className='h-full bg-black text-white mx-4 flex justify-center items-center text-4xl'>
                Loading...
            </div>
        )
    }
    if(error){
        return(
            <div className='h-full bg-black text-white mx-4 flex justify-center items-center text-4xl'>
                Error: {error}
            </div>
        )
    }

  return (
    <>
    <h1 className="text-4xl text-center font-['McLaren','cursive'] mx-4 py-4 bg-black text-white">Photos</h1>
    <div className="flex flex-wrap m-4 p-4 font-['McLaren','cursive'] bg-black text-white mt-0 justify-evenly items-center">
        {data.map((dt)=>{
            return(
                <div key={dt.id} className="flex flex-col justify-center items-center m-4 p-2 w-2xs">
                    <img src={dt.images?.[0] || dt.images?.[1] || dt.images?.[2] || dt.category?.image} alt="Product Image" width={300} className='rounded-md' />
                    <div className='text-wrap text-center h-4 items-center my-3'>{dt.title}</div>
                </div>
            )
        })}

    </div>
    </>
  )
}

export default UseFetch