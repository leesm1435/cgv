import React from 'react'

function MoviesInput() {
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
        value='changeto{movies.image}'
        placeholder="이미지 주소 입력하세요"
        />
      </p>
      <p>
        <label htmlFor="movie_age">
          연령대
        </label>
        <span>:</span>
        <select name="age" id="movie_age" value='changeto{movies.age}'>
          <option value="연령대를 고르시오">연령대</option>
          <option value="All">All</option>
          <option value="5">5</option>
          <option value="12">12</option>
          <option value="15">15</option>
          <option value="19">19</option>
          <option value="45?">45?</option>
        </select>
      </p>
      <p>
        <label htmlFor="movie_title">
          영화제목
        </label>
        <span>:</span>
        <input type="text"
        id='movie_title'
        value='changeto{movies.title}'
        placeholder="이미지 주소 입력하세요"
        />
      </p>
      <p>
        <label htmlFor="movie_like">
          좋아요수
        </label>
        <span>:</span>
        <input type="number"
        id='movie_like'
        value='changeto{movies.like}'
        placeholder="현재 좋아요수를 입력하세요"
        />
      </p>
    </div>
  )
}

export default MoviesInput