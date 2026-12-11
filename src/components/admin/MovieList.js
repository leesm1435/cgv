import React from 'react'
import {Link} from 'react-router-dom';
import '../../style/admin/AdminMovieList.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass} from '@fortawesome/free-solid-svg-icons'

function MovieList() {
  const dummy = [
    {id:1, title:'치이카와', poster:'Movies01.png'}
  ];
  return (
    <>
      <section className='movie_list'>
        <div className='wrap'>
          <div className='search_wrap'>
            <input type="search" placeholder='영화제목' className='movie_search'/>
            <button type='button' className='search_button'><FontAwesomeIcon icon={faMagnifyingGlass} /></button>
          </div>
          <Link to="/admin/adminmovieadd" className='plus_Movie'>신규 작품 등록</Link>
        </div>
        <ul className="admin-movie-list">
          {dummy.map((movie) => (
            <li key={movie.id} className="movie-card">
                <img src={`${process.env.PUBLIC_URL}/images/${movie.poster}`} alt={movie.title} />
                <Link to="/admin" className="btn-edit">수정</Link>
                <Link to="/admin" className="btn-delete">삭제</Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

export default MovieList