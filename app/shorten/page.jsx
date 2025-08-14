"use client"
import Link from 'next/link'
import React from 'react'
import { useState } from 'react'
function shorten() {
    const [url,seturl] = useState("")
    const [shorturl,setshorturl]=useState("")
    const [generated,setGenerated] = useState("")
    const generate = async ()=>{
        let headersList = {
 "Accept": "*/*",
 "User-Agent": "Thunder Client (https://www.thunderclient.com)",
 "Content-Type": "application/json"
}

let bodyContent = JSON.stringify({
  "url": url,
  "shorturl": shorturl
});

let response = await fetch("/api/generate", { 
  method: "POST",
  body: bodyContent,
  headers: headersList
});

let data = await response.json();
setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`)
seturl("")
setshorturl("")
console.log(data);
alert(data.message)

    }
    
  return (
    <div className='mx-auto max-w-lg bg-purple-100 flex flex-col text-center justify-center items-center 
    my-16  p-8 rounded-lg gap-4'>
        <h1 className='font-bold my-2 text-2xl'>
            Generate your Short URLs
        </h1>
        <div className='flex flex-col gap-2'>
            <input type="text" 
            placeholder='Enter your URL'
            value={url}
            className='px-4 py-2 w-full text-center rounded-md focus:outline-purple-600'
            onChange={e=>{seturl(e.target.value)}} 
            
            />
            <input type="text"
             placeholder='Enter your preferred short URL text'
             value={shorturl}
             className='px-4 py-2 focus:outline-purple-600 text-center rounded-lg'
              onChange={e=>{setshorturl(e.target.value)}} 
             
             />
            <button
            className='bg-purple-500 shadow-lg rounded-md p-2 cursor-pointer hover:bg-purple-800 py-1 text-white'
            onClick={generate}>Generate</button>

        </div>

        {/* //risky part */}
        {
          generated &&
          <><span>Your Link:</span>    <code><Link target='_blank' href={generated}>{generated}</Link>
          </code>
          </>
        }
        
        
    </div>
  )
}

export default shorten