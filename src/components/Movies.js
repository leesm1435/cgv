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
  
  //////////////////////onremove
  const onRemove=(id)=>{
    setItem(item.filter((number)=>number.id!==id))
  }
  ////////////////////////ondatachange
  const{image, age, title, like}=inputs;
  const onDataChange=(e)=>{
    const {name, value} = e.target;

    setInputs({
      ...inputs,
      [name]:value
    })
  }
/////////////////////////oncreate
const onCreate = ()=>{
  const product={
    id:nextId.current,
    image,
    age,
    title,
    like
  }
  

  setItem([
      ...item,
      product      
    ])
    setInputs({
      image:'',
      age:'',
      title:'',
      like:''
    })
    nextId.current+=1
  }
    console.log(inputs)
    const [open, setOpen] = useState(false)
    const [on, setOn] = useState(false)
    const onToggle = ()=>{
    setOpen(!open)
  }
  const onToggle2 = ()=>{
    setOn(!on)
  }
  return (
    <div className='Movies'>
      전체영화페이지
      <ul className='MoviesTab'>
        <li><Link to=''>전체영화</Link></li>
        <li><Link to=''>ICECON</Link></li>
        <li><Link to=''>CGV ONLY</Link></li>
        <li><Link to=''>아트하우스</Link></li>
        <li><Link to=''>액티비티</Link></li>
      </ul>
      <button name='add' className='addButton' onClick={onToggle}>추가/닫기</button>
      <button name='edit' className='editButton' onClick={onToggle2}>삭제/닫기</button>
      <div className={`openInput ${ open ? 'wide' : ''}`}>

      <MoviesInput
      image={image}
      age={age}
      title={title}
      like={like}
      onDataChange={onDataChange}
      onCreate={onCreate}
      />
      </div>
    <ul className='MoviesUl'>
      {item.map((abcd)=>
      <MoviesOutput 
      item={abcd} 
      key={abcd.id}
      onRemove={onRemove}
      on={on}
      />
    )}
    </ul>

      
    </div>
  )
}

export default Movies