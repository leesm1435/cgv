import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay } from 'swiper/modules'
import 'swiper/css'
import './ThumbSlider.css'

function ThumbSlider() {
  const navigate = useNavigate()
  const [movies, setMovies] = useState([])
  const [main, setMain] = useState(null)
  const [thumbs, setThumbs] = useState(null)

  // 백엔드에서 영화 10개 가져오기
  useEffect(() => {
    axios.get('http://localhost:9070/movie')
      .then(res => setMovies(res.data))
      .catch(err => console.log(err))
  }, [])

  // 영화별 평점, 누적관객수 (null = 불러오는 중, false = 실패)
  const [stats, setStats] = useState(null)

  useEffect(() => {
    axios.get('http://localhost:9070/movie/stats')
      .then(res => {
        setStats(Array.isArray(res.data) ? res.data : false)
      })
      .catch(err => {
        console.log(err)
        setStats(false) // 실패해도 슬라이드는 보여줌
      })
  }, [])

  const audienceOf = no =>
    Number((stats || []).find(s => s.movie_no === no)?.audience || 0)
  const totalAudience = (stats || []).reduce((sum, s) => sum + Number(s.audience), 0)

  const scoreOf = no => {
    const score = (stats || []).find(s => s.movie_no === no)?.score
    return score == null ? '-' : Number(score).toFixed(1)
  }

  // 예매율 = 전체 예매 인원 중 이 영화의 비율, 순위는 인원 기준
  const bookingRateOf = no => {
    const count = audienceOf(no)
    if (count === 0) return null
    return {
      rank: stats.filter(s => Number(s.audience) > count).length + 1,
      percent: (count / totalAudience * 100).toFixed(1)
    }
  }

  // 예매 인원이 많은 순서로 10개 (같으면 원래 순서)
  const rankedMovies = [...movies]
    .sort((a, b) => audienceOf(b.no) - audienceOf(a.no))
    .slice(0, 10)

  // PC(1025px 이상)인지 창 크기를 확인
  const [isPc, setIsPc] = useState(() => window.innerWidth >= 1025)

  useEffect(() => {
    const handleResize = () => setIsPc(window.innerWidth >= 1025)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // when one slider moves, move the other to the same slide
  const sync = (from, to) => {
    if (to && !to.destroyed && to.realIndex !== from.realIndex) {
      to.slideToLoop(from.realIndex)
    }
  }

  // loop은 슬라이드가 준비된 뒤에 만들어야 제대로 동작함
  if (movies.length === 0 || stats === null) return null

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
        {rankedMovies.map(movie => (
          <SwiperSlide key={movie.no} style={{
            backgroundImage: `url("${process.env.PUBLIC_URL}/images/movieposter/${movie.movie_poster}")`
          }}>
            <div className="leftWrap">

            <img
              src={`${process.env.PUBLIC_URL}/images/movieposter/${movie.movie_poster}`}
              alt={movie.movie_title}
              />
              </div>
            <div className='movieInfo'>
              <h3>{movie.movie_title}</h3>
              <p className='movieMeta'>
                {movie.movie_genre} · {movie.movie_runtime}분 · {movie.movie_rating}
              </p>
              <p>{movie.movie_synopsis}</p>
              <dl className='movieStats'>
                <div>
                  <dt>실관람평</dt>
                  <dd><strong>{scoreOf(movie.no)}</strong></dd>
                </div>
                <div>
                  <dt>예매율</dt>
                  <dd>
                    {bookingRateOf(movie.no) ? (
                      <>
                        <strong>{bookingRateOf(movie.no).rank}</strong>위 ({bookingRateOf(movie.no).percent}%)
                      </>
                    ) : <strong>-</strong>}
                  </dd>
                </div>
                <div>
                  <dt>누적관객수</dt>
                  <dd>
                    <strong>{stats ? audienceOf(movie.no).toLocaleString() : '-'}</strong>
                    {stats && '명'}
                  </dd>
                </div>
              </dl>
            <button
              type='button'
              className='reserveBtn'
              onClick={() => navigate('/tickets', { state: { movieNo: movie.no } })}
            >
              예매하기
            </button>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <Swiper
        className='thumbSwiper'
        onSwiper={setThumbs}
        onSlideChange={s => sync(s, main)}
        direction='vertical'
        // PC: 선택한 영화를 가운데 두고 5개, 그 이하: 선택한 영화부터 3개
        // key가 바뀌면 목록을 새로 만들고, 보던 영화에서 이어감
        key={isPc ? 'pc' : 'tablet'}
        initialSlide={main?.realIndex || 0}
        slidesPerView={isPc ? 5 : 3}
        centeredSlides={isPc}
        spaceBetween={12}
        slideToClickedSlide={true}
        loop={true}
        >
        {rankedMovies.map((movie, index) => (
          <SwiperSlide key={movie.no}>
            <span className='rank'>{index + 1}</span>
            {movie.movie_title}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default ThumbSlider
