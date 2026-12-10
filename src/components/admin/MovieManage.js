import React from 'react'
import '../../style/admin/AdminManage.css'
import Nav from './Nav';
import MovieList from './MovieList'

function MovieManage() {
  return (
    <>
      <main>
        <div className='mainWrap'>
        <Nav />
        <MovieList />
        </div>
      </main>
    </>
  )
}

export default MovieManage