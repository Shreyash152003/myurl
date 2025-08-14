import Image from "next/image";
import Link from "next/link";
import shorten from "./shorten/page";

export default function Home() {
  return (
    <main className="bg-purple-100">
      <section className="grid grid-cols-2 h-[50vh]">
        <div className=" flex flex-col gap-4 items-center justify-center">
          <p className="font-bold text-black text-2xl">
            The best Url Shortner in the market
          </p>
          <p className="px-5 text-center">
            We are the most straight forward url shortner in the world.Most of the url shortners
            will track you or ask you to give your details for login. But we are here to provide the service 
            as fast as possible so dont take stress and get the url quickly.
          </p>
          <li className="flex gap-4">
                  <Link href="/shorten"><button className='bg-purple-500 shadow-lg rounded-md p-2 cursor-pointer hover:bg-purple-800 py-1  text-white '>Try Now</button></Link>
          <Link href="/github"><button className='bg-purple-500 shadow-lg rounded-md p-2 cursor-pointer hover:bg-purple-800 py-1 text-white'>GitHub</button></Link>
          </li>
          

        </div>
        <div className=" flex justify-start relative">
        <img src="/vector.jpg" alt="welcome image"  className="mix-blend-darken" />
        </div>
      </section>
    </main>
  );
}
