import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function MoviesOutput({item, onRemove, on}) {
  const navigate = useNavigate()
    const ageClass = {
      '전체 관람가' : 'all',
      '12세 관람가': 'twelve',
      '15세 관람가': 'fifteen',
      '19세 관람가': 'nineteen'
    }

  
  return (
    <>
      <li className='movieBlock'>
        <div className='moviePoster'>
          <img src={`${process.env.PUBLIC_URL}/images/movieposter/${item.movie_poster}`} alt="" />
        </div>

        <div className="movieAgeTextWrap">
          <p className={`moviesAge ${ageClass[item.movie_rating]} `}>
            {item.movie_rating === '전체 관람가'? 'all': 
              '12세 관람가'? '12':
              '15세 관람가'? '15': '19'
            }
          </p>
          <p className='moviesTitle'>{item.movie_title}</p>
        </div>
        <div className="movieButtonWrap">

        <p className='moviesLike'>♥{item.movie_runtime}</p>
        <input type="button" className='Reservebutton' value='예매하기' 
        onClick={()=>{navigate('/tickets')}}/>
        </div>
        <input type="button" className={`del_btn ${on ? 'on' : ''} `} value='X' onClick={()=>onRemove(item.no)} />
      </li>
    </>
  )
}

export default MoviesOutput