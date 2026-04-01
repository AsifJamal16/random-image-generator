import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import './images.css'
const Images = () => {
  const[random,setRandom]=useState(0);
  const[imageSrc,setImageSrc]=useState('');
  useEffect(()=>{
    getRandomImages();
  },[]);
  async function getRandomImages(){
    const rand=Math.random();
    setRandom(rand);
    const url=`https://picsum.photos/300?random=${random}`
    setImageSrc(url);
  }
  return (
    <>
      <div className="main">
        <h1>Random Image generator</h1>
        <button onClick={getRandomImages}>get Image</button><br /><br />
        <img src={imageSrc} alt="" />
      </div>
    </>
  )
}

export default Images
