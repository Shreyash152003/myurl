import React from 'react'
import Link from 'next/link'
import shorten from '@/app/shorten/page.jsx'

function Navbar() {
  return (
   <nav className='h-16 bg-purple-700 flex justify-between px-3 items-center text-white'>
    <div className='logo font-bold text-lg'>
       <Link href="/">BitLinks</Link>
    </div>
      <ul className='flex gap-4 justify-center items-center text-white'>
        <Link href="/"><li>Home</li></Link>
        <Link href="/about"><li>About</li></Link>
        <Link href="/shorten"><li>Shorten</li></Link>
        <Link href="/contact"><li>Contact Us</li></Link>
        <li className='flex gap-3'>
          <Link href="/shorten"><button className='bg-purple-500 shadow-lg rounded-md p-2 cursor-pointer hover:bg-purple-800 py-1 font-bold '>Try Now</button></Link>
          <Link href="/github"><button className='bg-purple-500 shadow-lg rounded-md p-2 cursor-pointer hover:bg-purple-800 py-1 font-bold'>GitHub</button></Link>
        </li>
        

      </ul>

   </nav>
  )
}

export default Navbar