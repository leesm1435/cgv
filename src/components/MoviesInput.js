import React, { useState } from 'react'

function MoviesInput({image,age,title,like,onDataChange,onCreate}) {

  const [error, setError] = useState({})
const handleClick =  ()=>{
      if(validate()){
        onCreate();
      }
    }

    //////////////////
const validate=()=>{

    const newError={};

    if(!image.trim()){
      newError.image="이미지 파일명을 입력하세요."
    }else if(!/\.(jpg|jpeg|html|png|gif)/i.test(image)){
      newError.image="유효한 이미지 확장자(jpg, jpeg, png, gif)를 입력하세요"
    }

    if(!age.trim()){
      newError.age="나이를 입력하세요"
    }
    if(!title.trim()){
      newError.title="상품명을 입력하세요"
    }

    if(!like.trim()){
      newError.like="가격정보를 입력하세요"
    }else if(!/^\d+$/.test(like)){
      newError.like="가격정보는 숫자만 입력 가능합니다"
    }

    setError(newError);//////미친놈 숨어서 뭐하는거야
    return Object.keys(newError).length===0;
  }
  

    //////////////////
  return (
    <div className='MoviesInput'>
      <h2>영화 입력칸</h2>
      <p>
        <label htmlFor="movie_image">
          이미지
        </label>
        <span>:</span>
        <input type="text"
        id='movie_image'
        name='image'
        value={image}
        onChange={onDataChange}
        placeholder="이미지 주소 입력하세요"
        />

      </p>
        {error.image&&<div className='movieError'>{error.image}</div>}
      <p>
        <label htmlFor="movie_age">
          연령대
        </label>
        <span>:</span>
        <select 
        name="age" 
        id="movie_age" 
        onChange={onDataChange}
        value={age} 
        >
          <option value="연령대를 고르시오">연령대</option>
          <option value="All">All</option>
          <option value="5">5</option>
          <option value="12">12</option>
          <option value="15">15</option>
          <option value="19">19</option>
          <option value="45?">45?</option>
        </select>
      </p>
        {error.age&&<div className='movieError'>{error.age}</div>}
      <p>
        <label htmlFor="movie_title">
          영화제목
        </label>
        <span>:</span>
        <input type="text"
        id='movie_title'
        value={title}
        name='title'
        onChange={onDataChange}
        placeholder="영화 제목을 입력하세요"
        />
      </p>
        {error.title&&<div className='movieError'>{error.title}</div>}
      <p>
        <label htmlFor="movie_like">
          좋아요수
        </label>
        <span>:</span>
        <input type="number"
        id='movie_like'
        name='like'
        onChange={onDataChange}
        value={like}
        placeholder="현재 좋아요수를 입력하세요"
        />
      </p>
        {error.like&&<div className='movieError'>{error.like}</div>}
        <div className="buttonSpace">
          <input type="button" className="submit_btn" value='내용 입력' onClick={handleClick}/>
        </div>
    </div>
  )
}

export default MoviesInput