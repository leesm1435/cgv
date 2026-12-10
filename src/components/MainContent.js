
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

import '../style/MainContent.css';

export default function MainContent() {

  // 모바일 화면 확인
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 767);

  // 태블릿 및 모바일 포스터 클릭 상태
  const [activeMovie, setActiveMovie] = useState('');
  
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 767);

      // PC 화면으로 변경되면 클릭 상태 초기화
      if (window.innerWidth > 1024) {
        setActiveMovie('');
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // 영화 포스터 클릭 함수
  const handleMovieClick = (id) => {
    setActiveMovie(activeMovie === id ? '' : id);
  };

  // 영화 데이터
  const movieList = [
    {
      id: 1,
      image: '/images/MainPic01.jpg',
      description: '영화 소개 내용 1'
    },
    {
      id: 2,
      image: '/images/MainPic02.jpg',
      description: '영화 소개 내용 2'
    },
    {
      id: 3,
      image: '/images/MainPic03.jpg',
      description: '영화 소개 내용 3'
    },
    {
      id: 4,
      image: '/images/MainPic04.jpg',
      description: '영화 소개 내용 4'
    }
  ];

  return (
    <>
      <section className='MainContent'>

        {/* 상단 블라인드 */}
        <div className='M_MC_blind'></div>

        <h2>메인콘텐츠 영역</h2>

        {/* 영화 포스터 영역 */}
        <div className='M_MC_MovieFrame'>

          <div className='M_MC_Swiper'>

            <Swiper
              key={isMobile ? 'mobile' : 'desktop'}
              modules={[Pagination]}

              slidesPerView={isMobile ? 1 : 4}
              spaceBetween={isMobile ? 10 : 20}

              pagination={
                isMobile
                  ? { clickable: true }
                  : false
              }

              allowTouchMove={isMobile}
              simulateTouch={isMobile}
              loop={isMobile}
            >

              {movieList.map((movie) => (
                <SwiperSlide key={movie.id}>

                  {/* 포스터 */}
                  <div
                    className={`movieImg ${activeMovie === movie.id ? 'active' : ''}`}
                    onClick={() => handleMovieClick(movie.id)}
                  >

                    <img
                      src={`${process.env.PUBLIC_URL}${movie.image}`}
                      alt={`영화 포스터 ${movie.id}`}
                    />

                    {/* 포스터 설명 */}
                    <div className='movieOverlay'>
                      <p>{movie.description}</p>
                    </div>

                  </div>

                  {/* 예매 버튼 */}
                  <button type='button'>
                    예매하기
                  </button>

                </SwiperSlide>
              ))}

            </Swiper>

          </div>

        </div>

        {/* 바로가기 버튼 */}
        <ul className='M_MC_QuickBtn'>

          <li>
            <Link to='/'>
              <span>▦</span>
              영화 더보기
            </Link>
          </li>

          <li>
            <Link to='/tickets'>
              <span>▦</span>
              빠른 예매
            </Link>
          </li>

        </ul>

      </section>
    </>
  );
}
