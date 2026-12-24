import React, { useEffect, useRef, useState } from 'react'
import MoviesInput from './MoviesInput'
import MoviesOutput from './MoviesOutput'
import movielist from '../../data/Movies.json'
import { Link } from "react-router-dom";
import './Movies.css'
import axios from 'axios';


function Movies() {
  

    const [movie, setMovie] = useState([])

    const loadData = ()=>{
      axios.get('http://localhost:9070/movie')
      .then((res)=>{
        setMovie(res.data)
      })
      .catch(err=>{console.log(err)})
    }
    useEffect(()=>{
      loadData()
    },[])
    const [addItems, setAddItems]= useState(1) 
    let itemPerPage = 12*addItems
    const newMovies = movie.slice(0, itemPerPage)
  return (
    <div className='Movies'>
      <ul className='MoviesTab'>
        <li id='on'><Link to=''>전체영화</Link></li>
        <li><Link to=''>ICECON</Link></li>
        <li><Link to=''>CGV ONLY</Link></li>
        <li><Link to=''>아트하우스</Link></li>
        <li><Link to=''>액티비티</Link></li>
      </ul>
      
      
    <ul className='MoviesUl'>
      {newMovies.map((abcd)=>
      <MoviesOutput 
      item={abcd} 
      key={abcd.no}
      />
    )}
    </ul>

    <button className='seeMore' onClick={()=>{setAddItems(addItems+1)}}>더보기</button>
    </div>
  )
}

export default Movies