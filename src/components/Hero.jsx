import React from 'react'

function hero() {
  return (
      <div className='  bg-black  bg-fixed text-white  '>
  <div class="container  flex  py-44 md:flex-row-reverse  flex-col items-center justify-between">
    <div class="  pl-10">
      <h1 class=" text-3xl   text-amber-500  pl-5">Hello, <br />  I'm  Muneeb<br/>I'm a full stack web developer
        
      </h1>
      <p class=" text-amber-300  text-justify  p-5">Copper mug try-hard pitchfork pour-over freegan
         heirloom neutra air plant cold-pressed tacos poke beard tote bag. Heirloom echo Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore dolorem soluta hic asperiores aliquam aperiam molestias eaque, maxime nihil quibusdam id?
          park</p>
      <div class="m-2 ml-5">
        <button class="inline-flex text-white  bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded text-lg ">Contact us</button>
      </div>
    </div>
    <div class=" m-10  ">
      <img class="mask-b-from-20% mask-radial-[40%_60%] mask-radial-from-20% w-500   " alt="hero" src="WhatsApp Image 2026-01-26 at 3.55.27 PM.jpeg"/>
    </div>
  </div>
    </div>
  )
}

export default hero
