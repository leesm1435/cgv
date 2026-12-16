import React, { useState } from 'react'

function MoviesOutput({item, onRemove, on}) {

    const ageClass = {
      5: 'all',
      12: 'twelve',
      15: 'fifteen',
      19: 'nineteen'
    }

  
  return (
    <>
      <li className='movieBlock'>
        <div className='moviePoster'>
          <img src={`${process.env.PUBLIC_URL}/images/${item.image}`} alt="" />
        </div>

        <div className="movieAgeTextWrap">
          <p className={`moviesAge ${ageClass[item.age]} `}>{item.age}</p>
          <p className='moviesTitle'>{item.title}</p>
        </div>
        <div className="movieButtonWrap">

        <p className='moviesLike'>♥{item.like}</p>
        <input type="button" className='Reservebutton' value='예매하기' />
        </div>
        <input type="button" className={`del_btn ${on ? 'on' : ''} `} value='X' onClick={()=>onRemove(item.id)} />
      </li>
    </>
  )
}

export default MoviesOutput