import React, { useState } from 'react'
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";
import { faPlus, faMinus } from "@fortawesome/free-solid-svg-icons";
import '../style/Tickets.css'



function Tickets() {
  const regions = ['서울', '경기', '강원', '대전/충청', '대구', '부산/울산', '경상', '광주/전라/제주'];
  const theatersByRegion = {
    '서울': [
      '강남', '강변', '고덕강일', '구로', '대학로', '동대문', '등촌', '명동',
      '미아', '방학', '불광', '상봉', '성신여대입구', '수유', '신촌아트레온',
      '씨네드쉐프 압구정', '씨네드쉐프 용산', '압구정', '여의도', '연남',
      '영등포타임스퀘어', '왕십리', '용산아이파크몰', '중계', '천호',
      '청담씨네시티', '피카디리1958', '홍대'
    ],
    '경기': ['경기광주', '고양백석', '고양행신', '광교', '구리', '기흥', '김포', '동탄', '부천', '분당', '수원', '안산', '의정부', '일산', '판교', '평택'],
    '강원': ['강릉', '원주', '인제', '춘천'],
    '대전/충청': ['대전', '대전탄방', '대전터미널', '세종', '천안', '천안터미널', '청주(서문)', '청주지웰시티', '충주교현'],
    '대구': ['대구', '대구스타디움', '대구아카데미', '대구월성', '대구한일', '대구현대'],
    '부산/울산': ['대연', '동래', '부산명지', '서면', '센텀시티', '아시아드', '울산삼산', '울산진장', '화명'],
    '경상': ['거제', '구미', '김해', '마산', '양산', '진주혁신', '창원', '포항'],
    '광주/전라/제주': ['광주상무', '광주첨단', '광주충장로', '광주터미널', '군산', '목포평화광장', '순천', '여수웅천', '전주고사', '제주']
  };
  const dates = ['11.02(월)', '11.03(화)', '11.04(수)', '11.05(목)', '11.06(금)', '11.07(토)', '11.08(일)', '11.09(월)'];
  const screens = [
    { img: '/images/screen01.png', name: 'Dolby Atmos' },
    { img: '/images/screen02.png', name: 'IMAX' },
    { img: '/images/screen03.png', name: 'SCREENX' },
    { img: '/images/screen04.png', name: '4DX' },
    { img: '/images/screen05.png', name: 'SUITE CINEMA' },
    { img: '/images/screen06.png', name: 'CINE de CHEF' },
    { img: '/images/screen07.png', name: 'GOLD CLASS' },
  ];
  const times = ['14:20-16:20', '15:20-17:20', '18:20-20:20', '21:20-23:20'];
  const peopleTypes = ['성인', '청소년', '우대', '경로'];

  const movies = [
    { img: '/images/Movies01.png', title: '치이카와' },
    { img: '/images/Movies02.png', title: '최종면접' },
    { img: '/images/Movies03.png', title: '하트 오브 더 비스트' },
    { img: '/images/Movies04.png', title: '듄:파트3' },
    { img: '/images/Movies05.png', title: '전원 사형' },
  ];

  const [selectedMovie, setSelectedMovie] = useState(movies[3]);
  const [selectedRegion, setSelectedRegion] = useState('서울');
  const [selectedTheater, setSelectedTheater] = useState('강남');
  const [selectedDate, setSelectedDate] = useState('11.02(월)');
  const [selectedScreen, setSelectedScreen] = useState('Dolby Atmos');
  const [selectedTime, setSelectedTime] = useState('14:20-16:20');
  const [people, setPeople] = useState({ 성인: 1, 청소년: 0, 우대: 0, 경로: 0 });

  const handleRegionClick = (region) => {
    setSelectedRegion(region);
    setSelectedTheater(theatersByRegion[region][0]);
  };

  const theaters = theatersByRegion[selectedRegion] || [];

  const handlePeopleChange = (type, delta) => {
    setPeople((prev) => ({
      ...prev,
      [type]: Math.max(0, prev[type] + delta),
    }));
  };

  const peopleText =
    peopleTypes
      .filter((type) => people[type] > 0)
      .map((type) => `${type} ${people[type]}명`)
      .join(', ') || '선택 안함';

  return (
    <>
      <section
        className='Tickets'
        style={{
          '--bg-img': `url(${process.env.PUBLIC_URL}${selectedMovie.img})`,
        }}
      >
        <div className='Tickets_inner'> 
          <div className='Tickets_left'>
            <div className='Tickets_movie'>
              <h2>영화</h2>
              <ul>
                <button type='button'aria-label="이전"><FontAwesomeIcon icon={faChevronLeft} /></button>
                {movies.map((movie) => (
                  <li
                    key={movie.img}
                    className={selectedMovie.img === movie.img ? 'active' : ''}
                    onClick={() => setSelectedMovie(movie)}
                  >
                    <img src={movie.img} alt={movie.title} />
                  </li>
                ))}
                <button type='button'aria-label="다음"><FontAwesomeIcon icon={faChevronRight} /></button>
              </ul>
            </div>{/*-------------영화------------*/}

            <div className='Tickets_region'>
              <h2>지역</h2>
              <ul>
                {regions.map((region) => (
                  <li
                    key={region}
                    className={selectedRegion === region ? 'active' : ''}
                    onClick={() => handleRegionClick(region)}
                  >
                    {region}
                  </li>
                ))}
              </ul>
            </div>{/*-------------지역------------*/}

            <div className='Tickets_theater'>
              <h2>극장</h2>
              <ul>
                <button type='button'aria-label="이전"><FontAwesomeIcon icon={faChevronLeft} /></button>
                {theaters.map((theater) => (
                  <li
                    key={theater}
                    className={selectedTheater === theater ? 'active' : ''}
                    onClick={() => setSelectedTheater(theater)}
                  >
                    {theater}
                  </li>
                ))}
                <button type='button'aria-label="다음"><FontAwesomeIcon icon={faChevronRight} /></button>
                {/* <li>미아</li>
                <li>방학</li>
                <li>불광</li>
                <li>상봉</li>
                <li>성신여대입구</li>
                <li>수유</li>
                <li>신촌아트레온</li>
                <li>씨네드쉐프 압구정</li>
                <li>씨네드쉐프 용산</li>
                <li>압구정</li>
                <li>여의도</li>
                <li>연남</li>
                <li>영등포타임스퀘어</li>
                <li>왕십리</li>
                <li>용산아이파크몰</li>
                <li>중계</li>
                <li>천호</li>
                <li>청담씨네시티</li>
                <li>피카디리1958</li>
                <li>홍대</li> */}
              </ul>
            </div>{/*-------------극장------------*/}

            <div className='Tickets_date'>
              <h2>날짜</h2>
              <ul>
                <button type='button'aria-label="이전"><FontAwesomeIcon icon={faChevronLeft} /></button>
                {dates.map((date) => (
                  <li
                    key={date}
                    className={selectedDate === date ? 'active' : ''}
                    onClick={() => setSelectedDate(date)}
                  >
                    {date}
                  </li>
                ))}
                <button type='button'aria-label="다음"><FontAwesomeIcon icon={faChevronRight} /></button>
              </ul>
            </div>{/*-------------날짜------------*/}

            <div className='Tickets_screen'> 
              <h2>상영관</h2>
              <ul>
                {screens.map((screen) => (
                  <li
                    key={screen.name}
                    className={selectedScreen === screen.name ? 'active' : ''}
                    onClick={() => setSelectedScreen(screen.name)}
                  >
                    <img src={screen.img} alt={screen.name} />
                  </li>
                ))}
              </ul>
            </div>{/*-------------상영관------------*/}

            <div className='Tickets_time'>
              <h2>시간</h2>
              <ul>
                {times.map((time) => (
                  <li
                    key={time}
                    className={selectedTime === time ? 'active' : ''}
                    onClick={() => setSelectedTime(time)}
                  >
                    {time}
                  </li>
                ))}
              </ul>
            </div>{/*-------------시간------------*/}

            <div className='Tickets_people'>
              <ul>
                {peopleTypes.map((type) => (
                  <li key={type}>
                    <p>{type}</p>
                    <div>
                      <FontAwesomeIcon
                        icon={faMinus}
                        onClick={() => handlePeopleChange(type, -1)}
                      />
                      <span>{people[type]}</span>
                      <FontAwesomeIcon
                        icon={faPlus}
                        onClick={() => handlePeopleChange(type, 1)}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>{/*-------------인원------------*/}
          </div>{/*왼쪽박스*/}



          <div className='Tickets_right'>
            <figure>
              <img src={selectedMovie.img} alt={selectedMovie.title} />
              <div>
                <p>영화&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{selectedMovie.title}</p>
                <p>지역&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{selectedRegion}</p>
                <p>극장&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;CGV{selectedTheater}</p>
                <p>날짜&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{selectedDate}</p>
                <p>상영관&nbsp;&nbsp;&nbsp;{selectedScreen}</p>
                <p>시간&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{selectedTime.replace('-', ' ~ ')}</p>
                <p>인원&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{peopleText}</p>
              </div>
              <button type='button'>자리선택</button>
              <button type='button'>예매하기</button>
            </figure>
          </div>{/*오른쪽박스*/}
        </div>{/*이너박스*/}
      </section>
    </>
  )
}

export default Tickets