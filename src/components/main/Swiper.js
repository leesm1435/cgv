import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import './ThumbSlider.css'

function ThumbSlider() {
  const [movies, setMovies] = useState([])
  const [main, setMain] = useState(null)
  const [thumbs, setThumbs] = useState(null)

  // 백엔드에서 영화 10개 가져오기
  useEffect(() => {
    axios.get('http://localhost:9070/movie')
      .then(res => setMovies(res.data.slice(0, 10)))
      .catch(err => console.log(err))
  }, [])

  // when one slider moves, move the other to the same slide
  const sync = (from, to) => {
    if (to && !to.destroyed && to.realIndex !== from.realIndex) {
      to.slideToLoop(from.realIndex)
    }
  }

  // loop은 슬라이드가 준비된 뒤에 만들어야 제대로 동작함
  if (movies.length === 0) return null

  return (
    <div className='gallery'>
      <Swiper
        className='mainSwiper'
        modules={[Autoplay]}
        autoplay={{ delay: 8000, disableOnInteraction: false }}
        direction='vertical'
        onSwiper={setMain}
        onSlideChange={s => sync(s, thumbs)}
        loop={true}
      >
        {movies.map(movie => (
          <SwiperSlide key={movie.no}>
            <img
              src={`${process.env.PUBLIC_URL}/images/movieposter/${movie.movie_poster}`}
              alt={movie.movie_title}
            />
            <div className='movieInfo'>
              <h3>{movie.movie_title}</h3>
              <p className='movieMeta'>
                {movie.movie_genre} · {movie.movie_runtime}분 · {movie.movie_rating}
              </p>
              <p>{movie.movie_synopsis}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <Swiper
        className='thumbSwiper'
        onSwiper={setThumbs}
        onSlideChange={s => sync(s, main)}
        direction='vertical'
        slidesPerView={5}
        spaceBetween={12}
        centeredSlides={true}
        slideToClickedSlide={true}
        loop={true}
      >
        {movies.map(movie => (
          <SwiperSlide key={movie.no}>{movie.movie_title}</SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default ThumbSlider
