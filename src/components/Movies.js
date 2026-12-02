import React, { useRef, useState } from 'react'
import MoviesInput from './MoviesInput'
import MoviesOutput from './MoviesOutput'
import movielist from '../data/Movies.json'
import { Link } from "react-router-dom";
import '../style/Movies.css'


function Movies() {
  // 일단 가져오기
  const [item, setItem] = useState(movielist.movies)
  // 아이디 중복안되게 기본값(초기값)설정해주기
  const nextId = useRef(item.length+1)
  // 이제 막힌다 뭐해야되지?

  // 이것도 입력의 기본값인것같아
  const [inputs, setInputs] = useState({
    image:'',
    age:'',
    title:'',
    like:''
  })
  
  const{image, age, title, like}=inputs;




  console.log(item)
  console.log(movielist)
  console.log(nextId)
  return (
    <>
      전체영화페이지
      <ul>
        <li><Link to=''>전체영화</Link></li>
        <li><Link to=''>ICECON</Link></li>
        <li><Link to=''>CGV ONLY</Link></li>
        <li><Link to=''>아트하우스</Link></li>
        <li><Link to=''>액티비티</Link></li>
      </ul>
      <MoviesInput
      image={image}
      age={age}
      title={title}
      like={like}
      />
      {item.map((abcd)=>
      <MoviesOutput item={abcd} key={abcd.id}/>
    )}

      
    </>
  )
}

export default Movies