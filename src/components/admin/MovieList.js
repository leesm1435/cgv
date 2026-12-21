import React, { useEffect, useState } from 'react'
import {Link} from 'react-router-dom';
import '../../style/admin/AdminMovieList.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faMagnifyingGlass} from '@fortawesome/free-solid-svg-icons'
import axios from 'axios';

function MovieList() {
  const [data, setData] = useState([]);

  const loadData = () => {
    axios
      .get('http://localhost:9070/movie')
      .then((res) => {
        setData(res.data)
      })
      .catch(err => console.log(err));
  }

  useEffect(() => {
    loadData();
  },[]);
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
          {
            data.map((movie) => (
              <li key={movie.no} className="movie-card">
                  <img src={`${process.env.PUBLIC_URL}/images/movieposter/${movie.movie_poster}`} alt={movie.title} />
                  <Link to="/admin" className="btn-edit">수정</Link>
                  <Link to="/admin" className="btn-delete">삭제</Link>
              </li>
            ))
          }
        </ul>
      </section>
    </>
  )
}

export default MovieList