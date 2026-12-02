import React from 'react'

function MoviesOutput({item}) {
  
  return (
    <div>
      {item.image}
      {item.age}
      {item.title}
      {item.like}
    </div>
  )
}

export default MoviesOutput