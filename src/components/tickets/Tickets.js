
import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faChevronLeft,
  faChevronRight,
  faPlus,
  faMinus
} from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import './Tickets.css';

const API_URL = 'http://localhost:9070';

function Tickets() {
  // DB 데이터
  const navigate = useNavigate();

  // 메인 슬라이드에서 넘어온 영화 번호
  const requestedMovieNo = useLocation().state?.movieNo;

  const [movies, setMovies] = useState([]);
  const [regions, setRegions] = useState([]);
  const [theaters, setTheaters] = useState([]);
  const [auditoriums, setAuditoriums] = useState([]);
  const [screenings, setScreenings] = useState([]);

  // 선택 데이터
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedRegion, setSelectedRegion] = useState(null);
  const [selectedTheater, setSelectedTheater] = useState(null);
  const [selectedAuditorium, setSelectedAuditorium] = useState(null);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedScreening, setSelectedScreening] = useState(null);

  // 인원
  const peopleTypes = ['성인', '청소년', '우대', '경로'];

  const [people, setPeople] = useState({
    성인: 1,
    청소년: 0,
    우대: 0,
    경로: 0
  });

  // 좌석
  const [isSeatModalOpen, setIsSeatModalOpen] = useState(false);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [tempSeats, setTempSeats] = useState([]);

  // DB 예약 완료 좌석
  const [reservedSeats, setReservedSeats] = useState([]);

  // 예약 좌석 조회 상태
  const [reservedSeatsLoading, setReservedSeatsLoading] = useState(false);
  const [reservedSeatsError, setReservedSeatsError] = useState(false);

  const seatRows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const seatCols = [1, 2, 3, 4, 5, 6, 7, 8, 9];

  // 임시 좌석 배치
  const disabledSeats = [];

  // 슬라이드 인덱스
  const [movieStartIndex, setMovieStartIndex] = useState(0);
  const [regionStartIndex, setRegionStartIndex] = useState(0);
  const [theaterStartIndex, setTheaterStartIndex] = useState(0);
  const [dateStartIndex, setDateStartIndex] = useState(0);

  // 화면 크기에 따른 영화 포스터 표시 개수
  const [movieVisibleCount, setMovieVisibleCount] = useState(
    () => window.innerWidth <= 767 ? 3 : 5
  );

  // 영화 슬라이드의 마지막 이동 가능 인덱스
  const maxMovieStartIndex = Math.max(
    0,
    movies.length - movieVisibleCount
  );

  // 영화 슬라이드 이동 비율
  const movieSlidePercent = 100 / movieVisibleCount;

  // 화면 크기 변경 감지
  useEffect(() => {
    const handleResize = () => {
      setMovieVisibleCount(window.innerWidth <= 767 ? 3 : 5);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // 영화 개수 또는 화면 크기가 변경되면 이동 인덱스 조정
  useEffect(() => {
    setMovieStartIndex((prev) =>
      Math.min(prev, maxMovieStartIndex)
    );
  }, [maxMovieStartIndex]);

  // 이미지 경로
  const getPosterPath = (poster) => {
    return poster
      ? `${process.env.PUBLIC_URL}/images/movieposter/${poster}`
      : '';
  };

  // 1. 최초 영화와 지역 불러오기
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const [movieRes, regionRes] = await Promise.all([
          axios.get(`${API_URL}/movies`),
          axios.get(`${API_URL}/regions`)
        ]);

        const movieList = movieRes.data;
        const regionList = regionRes.data;

        setMovies(movieList);
        setRegions(regionList);

        const requestedIndex = Math.max(
          0,
          movieList.findIndex((movie) => movie.no === requestedMovieNo)
        );
        const visibleCount = window.innerWidth <= 767 ? 3 : 5;

        setSelectedMovie(movieList[requestedIndex] || null);
        // 선택한 영화가 포스터 목록에 보이도록 이동
        setMovieStartIndex(
          Math.max(0, Math.min(requestedIndex, movieList.length - visibleCount))
        );
        setSelectedRegion(regionList[0] || null);
      } catch (error) {
        console.error('영화 또는 지역 목록 불러오기 실패:', error);
      }
    };

    loadInitialData();
  }, [requestedMovieNo]);

  // 2. 지역 선택 시 극장 불러오기
  useEffect(() => {
    const loadTheaters = async () => {
      if (!selectedRegion) return;

      try {
        const res = await axios.get(
          `${API_URL}/theaters/${selectedRegion.region_no}`
        );

        setTheaters(res.data);
        setSelectedTheater(res.data[0] || null);
        setTheaterStartIndex(0);
      } catch (error) {
        console.error('극장 목록 불러오기 실패:', error);
        setTheaters([]);
        setSelectedTheater(null);
      }
    };

    loadTheaters();
  }, [selectedRegion]);

  // 3. 극장 선택 시 상영관 불러오기
  useEffect(() => {
    const loadAuditoriums = async () => {
      if (!selectedTheater) {
        setAuditoriums([]);
        setSelectedAuditorium(null);
        return;
      }

      try {
        const res = await axios.get(
          `${API_URL}/auditoriums/${selectedTheater.theater_no}`
        );

        setAuditoriums(res.data);

        setSelectedAuditorium(null);

        setScreenings([]);
        setSelectedDate('');
        setSelectedScreening(null);
        setDateStartIndex(0);
      } catch (error) {
        console.error('상영관 목록 불러오기 실패:', error);

        setAuditoriums([]);
        setSelectedAuditorium(null);
        setScreenings([]);
        setSelectedDate('');
        setSelectedScreening(null);
      }
    };

    loadAuditoriums();
  }, [selectedTheater]);

  // 4. 영화와 상영관 선택 시 상영 일정 불러오기
  useEffect(() => {
    const loadScreenings = async () => {
      if (!selectedMovie || !selectedAuditorium) {
        setScreenings([]);
        setSelectedDate('');
        setSelectedScreening(null);
        setDateStartIndex(0);
        return;
      }

      try {
        const res = await axios.get(`${API_URL}/screenings`, {
          params: {
            movie_no: selectedMovie.no,
            auditorium_no: selectedAuditorium.auditorium_no
          }
        });

        setScreenings(res.data);
        setSelectedDate('');
        setSelectedScreening(null);
        setDateStartIndex(0);
      } catch (error) {
        console.error('상영 일정 불러오기 실패:', error);

        setScreenings([]);
        setSelectedDate('');
        setSelectedScreening(null);
      }
    };

    loadScreenings();
  }, [selectedMovie, selectedAuditorium]);

  // 5. 선택한 상영 일정의 예약 좌석 불러오기
  useEffect(() => {
    let isMounted = true;

    const loadReservedSeats = async () => {
      if (!selectedScreening) {
        setReservedSeats([]);
        setReservedSeatsLoading(false);
        setReservedSeatsError(false);
        return;
      }

      setReservedSeats([]);
      setReservedSeatsLoading(true);
      setReservedSeatsError(false);

      try {
        const res = await axios.get(
          `${API_URL}/bookings/seats/${selectedScreening.screening_no}`
        );

        if (isMounted) {
          setReservedSeats(
            Array.isArray(res.data) ? res.data : []
          );
        }
      } catch (error) {
        console.error('예약 좌석 불러오기 실패:', error);

        if (isMounted) {
          setReservedSeats([]);
          setReservedSeatsError(true);
        }
      } finally {
        if (isMounted) {
          setReservedSeatsLoading(false);
        }
      }
    };

    loadReservedSeats();

    return () => {
      isMounted = false;
    };
  }, [selectedScreening]);

  // 날짜 목록
  const dates = [
    ...new Set(
      screenings.map((item) => item.screening_date?.slice(0, 10))
    )
  ].sort();

  // 선택 날짜의 상영 시간
  const times = screenings.filter(
    (item) => item.screening_date?.slice(0, 10) === selectedDate
  );

  // 상영관 종류 이름 표시
  const getScreenName = (type) => {
    const names = {
      일반관: '일반관',
      dolby: 'DOLBY',
      imax: 'IMAX',
      screenx: 'SCREENX',
      '4dx': '4DX',
      suitecinema: 'SUITE CINEMA',
      goldclass: 'GOLD CLASS'
    };

    return names[type] || type;
  };

  // 날짜 표시
  const formatDate = (date) => {
    if (!date) return '';

    const [year, month, day] = date.split('-');
    const dayNames = ['일', '월', '화', '수', '목', '금', '토'];

    const week = new Date(
      Number(year),
      Number(month) - 1,
      Number(day)
    ).getDay();

    return `${month}.${day}(${dayNames[week]})`;
  };

  // 시간 표시
  const formatTime = (time) => {
    return time ? time.slice(0, 5) : '';
  };

  // 지역 선택
  const handleRegionClick = (region) => {
    setSelectedRegion(region);
    setSelectedTheater(null);
    setSelectedAuditorium(null);
    setAuditoriums([]);
    setScreenings([]);
    setSelectedDate('');
    setSelectedScreening(null);
    setSelectedSeats([]);
    setReservedSeats([]);
    setDateStartIndex(0);
  };

  // 극장 선택
  const handleTheaterClick = (theater) => {
    setSelectedTheater(theater);
    setSelectedAuditorium(null);
    setAuditoriums([]);
    setScreenings([]);
    setSelectedDate('');
    setSelectedScreening(null);
    setSelectedSeats([]);
    setReservedSeats([]);
    setDateStartIndex(0);
  };

  // 영화 선택
  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
    setSelectedDate('');
    setSelectedScreening(null);
    setSelectedSeats([]);
    setReservedSeats([]);
    setDateStartIndex(0);
  };

  // 상영관 선택
  const handleAuditoriumClick = (auditorium) => {
    setSelectedAuditorium(auditorium);
    setSelectedDate('');
    setSelectedScreening(null);
    setSelectedSeats([]);
    setReservedSeats([]);
    setDateStartIndex(0);
  };

  // 인원 변경
  const handlePeopleChange = (type, delta) => {
    setPeople((prev) => ({
      ...prev,
      [type]: Math.max(0, prev[type] + delta)
    }));
  };

  const totalPeople = Object.values(people).reduce(
    (sum, count) => sum + count,
    0
  );

  const peopleText = peopleTypes
    .filter((type) => people[type] > 0)
    .map((type) => `${type} ${people[type]}명`)
    .join(', ') || '선택 안함';

  // 좌석 모달 열기
  const handleOpenSeatModal = () => {
    if (!selectedScreening) {
      alert('상영 날짜와 시간을 먼저 선택해주세요.');
      return;
    }

    if (reservedSeatsLoading) {
      alert('예약 좌석을 불러오는 중입니다. 잠시만 기다려주세요.');
      return;
    }

    if (reservedSeatsError) {
      alert('예약 좌석을 불러오지 못했습니다. 다시 시도해주세요.');
      return;
    }

    setTempSeats(selectedSeats);
    setIsSeatModalOpen(true);
  };

  // 좌석 선택
  const handleToggleSeat = (seatId) => {

    // 임시 배치 좌석, 이미 예약된 좌석 선택 불가
    if (
      disabledSeats.includes(seatId) ||
      reservedSeats.includes(seatId) ||
      reservedSeatsLoading ||
      reservedSeatsError
    ) {
      return;
    }

    setTempSeats((prev) => {
      if (prev.includes(seatId)) {
        return prev.filter((seat) => seat !== seatId);
      }

      if (prev.length >= 8) {
        alert('최대 8좌석까지 선택 가능합니다.');
        return prev;
      }

      return [...prev, seatId];
    });
  };

  // 좌석 선택 완료
  const handleConfirmSeats = () => {
    if (tempSeats.length !== totalPeople) {
      alert('선택한 인원과 좌석 수가 일치해야 합니다.');
      return;
    }

    setSelectedSeats(tempSeats);
    setIsSeatModalOpen(false);
  };

  // 예매하기
  const handleBooking = async () => {
    if (!selectedScreening) {
      alert('상영 날짜와 시간을 선택해주세요.');
      return;
    }

    if (totalPeople < 1) {
      alert('예매 인원을 선택해주세요.');
      return;
    }

    if (selectedSeats.length !== totalPeople) {
      alert('인원수와 좌석 수를 확인해주세요.');
      return;
    }

    // 로그인한 회원 아이디 가져오기
    const userId = localStorage.getItem('username');

    if (!userId) {
      alert('로그인이 필요합니다.');
      return;
    }

    try {
      await axios.post(`${API_URL}/bookings`, {
        screening_no: selectedScreening.screening_no,
        booking_date: selectedScreening.screening_date,
        people_count: totalPeople,
        seat_no: selectedSeats.join(','),
        user_id: userId
      });

      alert('예매가 완료되었습니다.');

      setSelectedSeats([]);
      setTempSeats([]);
      setReservedSeats([]);

      navigate('/ticketinfo');
    } catch (error) {
      console.error('예매 실패:', error);

      if (error.response?.status === 409) {
        alert('이미 예약된 좌석이 포함되어 있습니다. 좌석을 다시 선택해주세요.');

        // 중복 예약 발생 시 예약 좌석 다시 조회
        try {
          const res = await axios.get(
            `${API_URL}/bookings/seats/${selectedScreening.screening_no}`
          );

          setReservedSeats(
            Array.isArray(res.data) ? res.data : []
          );

          setSelectedSeats([]);
          setTempSeats([]);
        } catch (refreshError) {
          console.error('예약 좌석 갱신 실패:', refreshError);
          setReservedSeatsError(true);
        }
      } else {
        alert('예매에 실패했습니다. 다시 시도해주세요.');
      }
    }
  };

  return (
    <>
      <section
        className="Tickets"
        style={{
          '--bg-img': selectedMovie?.movie_poster
            ? `url("${getPosterPath(selectedMovie.movie_poster)}")`
            : 'none'
        }}
      >
        <div className="Tickets_inner">

          <div className="Tickets_left">

            {/* 영화 */}
            <div className="Tickets_movie">
              <h2>영화</h2>
              <ul>
                <button
                  type="button"
                  aria-label="이전"
                  className={movieStartIndex === 0 ? 'disabled' : ''}
                  disabled={movieStartIndex === 0}
                  onClick={() => setMovieStartIndex((prev) =>
                    Math.max(0, prev - 1)
                  )}
                >
                  <FontAwesomeIcon icon={faChevronLeft} />
                </button>

                <div className="slider_window">
                  <div
                    className="slider_track"
                    style={{
                      transform: `translateX(-${movieStartIndex * movieSlidePercent}%)`
                    }}
                  >
                    {movies.map((movie) => (
                      <li
                        key={movie.no}
                        className={selectedMovie?.no === movie.no ? 'active' : ''}
                        onClick={() => handleMovieClick(movie)}
                      >
                        <img
                          src={getPosterPath(movie.movie_poster)}
                          alt={movie.movie_title}
                        />
                      </li>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  aria-label="다음"
                  className={
                    movieStartIndex >= maxMovieStartIndex ? 'disabled' : ''
                  }
                  disabled={movieStartIndex >= maxMovieStartIndex}
                  onClick={() => setMovieStartIndex((prev) =>
                    Math.min(maxMovieStartIndex, prev + 1)
                  )}
                >
                  <FontAwesomeIcon icon={faChevronRight} />
                </button>
              </ul>
            </div>

            {/* 지역 */}
            <div className="Tickets_region">
              <h2>지역</h2>
              <ul>
                <button
                  type="button"
                  aria-label="이전"
                  className={regionStartIndex === 0 ? 'disabled' : ''}
                  onClick={() => setRegionStartIndex((prev) => Math.max(0, prev - 1))}
                >
                  <FontAwesomeIcon icon={faChevronLeft} />
                </button>

                <div className="slider_window">
                  <div
                    className="slider_track"
                    style={{ transform: `translateX(-${regionStartIndex * 12.5}%)` }}
                  >
                    {regions.map((region) => (
                      <li
                        key={region.region_no}
                        className={selectedRegion?.region_no === region.region_no ? 'active' : ''}
                        onClick={() => handleRegionClick(region)}
                      >
                        {region.region_name}
                      </li>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  aria-label="다음"
                  className={regionStartIndex + 8 >= regions.length ? 'disabled' : ''}
                  onClick={() => setRegionStartIndex((prev) =>
                    prev + 8 < regions.length ? prev + 1 : prev
                  )}
                >
                  <FontAwesomeIcon icon={faChevronRight} />
                </button>
              </ul>
            </div>

            {/* 극장 */}
            <div className="Tickets_theater">
              <h2>극장</h2>
              <ul>
                <button
                  type="button"
                  aria-label="이전"
                  className={theaterStartIndex === 0 ? 'disabled' : ''}
                  onClick={() => setTheaterStartIndex((prev) => Math.max(0, prev - 1))}
                >
                  <FontAwesomeIcon icon={faChevronLeft} />
                </button>

                <div className="slider_window">
                  <div
                    className="slider_track"
                    style={{ transform: `translateX(-${theaterStartIndex * 12.5}%)` }}
                  >
                    {theaters.map((theater) => (
                      <li
                        key={theater.theater_no}
                        className={selectedTheater?.theater_no === theater.theater_no ? 'active' : ''}
                        onClick={() => handleTheaterClick(theater)}
                      >
                        {theater.theater_name}
                      </li>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  aria-label="다음"
                  className={theaterStartIndex + 8 >= theaters.length ? 'disabled' : ''}
                  onClick={() => setTheaterStartIndex((prev) =>
                    prev + 8 < theaters.length ? prev + 1 : prev
                  )}
                >
                  <FontAwesomeIcon icon={faChevronRight} />
                </button>
              </ul>
            </div>

            {/* 상영관 */}
            <div className="Tickets_screen">
              <h2>상영관</h2>
              <ul>
                {auditoriums.length > 0 ? (
                  auditoriums.map((auditorium) => (
                    <li
                      key={auditorium.auditorium_no}
                      className={
                        selectedAuditorium?.auditorium_no === auditorium.auditorium_no
                          ? 'active'
                          : ''
                      }
                      onClick={() => handleAuditoriumClick(auditorium)}
                    >
                      <span>{getScreenName(auditorium.auditorium_type)}</span>
                    </li>
                  ))
                ) : (
                  <li className="empty">
                    극장을 먼저 선택해주세요.
                  </li>
                )}
              </ul>
            </div>

            {/* 날짜 */}
            <div className="Tickets_date">
              <h2>날짜</h2>
              <ul>
                <button
                  type="button"
                  aria-label="이전"
                  className={dateStartIndex === 0 ? 'disabled' : ''}
                  disabled={dateStartIndex === 0}
                  onClick={() => setDateStartIndex((prev) => Math.max(0, prev - 1))}
                >
                  <FontAwesomeIcon icon={faChevronLeft} />
                </button>

                <div className="slider_window">
                  <div
                    className="slider_track"
                    style={{ transform: `translateX(-${dateStartIndex * 12.5}%)` }}
                  >
                    {dates.map((date) => (
                      <li
                        key={date}
                        className={selectedDate === date ? 'active' : ''}
                        onClick={() => {
                          setSelectedDate(date);
                          setSelectedScreening(null);
                          setSelectedSeats([]);
                          setReservedSeats([]);
                        }}
                      >
                        {formatDate(date)}
                      </li>
                    ))}

                    {!selectedAuditorium && (
                      <li className="empty">
                        상영관을 먼저 선택해주세요.
                      </li>
                    )}

                    {selectedAuditorium && dates.length === 0 && (
                      <li className="empty">
                        등록된 상영 날짜가 없습니다.
                      </li>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  aria-label="다음"
                  className={dateStartIndex + 8 >= dates.length ? 'disabled' : ''}
                  disabled={dateStartIndex + 8 >= dates.length}
                  onClick={() => setDateStartIndex((prev) =>
                    prev + 8 < dates.length ? prev + 1 : prev
                  )}
                >
                  <FontAwesomeIcon icon={faChevronRight} />
                </button>
              </ul>
            </div>

            {/* 시간 */}
            <div className="Tickets_time">
              <h2>시간</h2>
              <ul>
                {times.map((screening) => (
                  <li
                    key={screening.screening_no}
                    className={
                      selectedScreening?.screening_no === screening.screening_no
                        ? 'active'
                        : ''
                    }
                    onClick={() => {
                      setSelectedScreening(screening);
                      setSelectedSeats([]);
                      setReservedSeats([]);
                    }}
                  >
                    {formatTime(screening.screening_time)}
                  </li>
                ))}

                {selectedDate && times.length === 0 && (
                  <li className="empty">
                    해당 날짜에 상영 일정이 없습니다.
                  </li>
                )}
              </ul>
            </div>

            {/* 인원 */}
            <div className="Tickets_people">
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
            </div>

          </div>

          {/* 오른쪽 예매 정보 */}
          <div className="Tickets_right">
            <figure>
              {selectedMovie && (
                <img
                  src={getPosterPath(selectedMovie.movie_poster)}
                  alt={selectedMovie.movie_title}
                />
              )}

              <div>
                <p>영화　　{selectedMovie?.movie_title || '선택 안함'}</p>
                <p>지역　　{selectedRegion?.region_name || '선택 안함'}</p>
                <p>극장　　{selectedTheater?.theater_name || '선택 안함'}</p>
                <p>
                  상영관　{selectedAuditorium
                    ? getScreenName(selectedAuditorium.auditorium_type)
                    : '선택 안함'}
                </p>
                <p>
                  날짜　　{selectedDate ? formatDate(selectedDate) : '선택 안함'}
                </p>
                <p>
                  시간　　{selectedScreening
                    ? formatTime(selectedScreening.screening_time)
                    : '선택 안함'}
                </p>
                <p>인원　　{peopleText}</p>
                <p>
                  좌석　　{selectedSeats.length > 0
                    ? selectedSeats.join(', ')
                    : '미선택'}
                </p>
              </div>

              <button type="button" onClick={handleOpenSeatModal}>
                자리선택
              </button>

              <button type="button" onClick={handleBooking}>
                예매하기
              </button>
            </figure>
          </div>

        </div>
      </section>

      {/* 좌석 선택 모달 */}
      {isSeatModalOpen && (
        <div
          className="seat_modal_overlay"
          onClick={() => setIsSeatModalOpen(false)}
        >
          <div
            className="seat_modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="seat_screen">
              <div className="screen_line"></div>
              <span>SCREEN</span>
            </div>

            {/* 예약 좌석 안내 */}
            <div className="seat_legend">
              <span>□ 선택 가능</span>
              <span>■ 예약 완료</span>
              <span>✕ 사용 불가</span>
            </div>

            {reservedSeatsLoading ? (
              <p>예약 좌석을 불러오는 중입니다.</p>
            ) : reservedSeatsError ? (
              <p>예약 좌석을 불러오지 못했습니다. 창을 닫고 다시 시도해주세요.</p>
            ) : (
              <div className="seat_grid">
                {seatRows.map((row) =>
                  seatCols.map((col) => {
                    const seatId = `${row}${col}`;

                    // 임시 배치 좌석
                    const isLayoutDisabled = disabledSeats.includes(seatId);

                    // DB 예약 완료 좌석
                    const isReserved = reservedSeats.includes(seatId);

                    // 내가 선택한 좌석
                    const isSelected = tempSeats.includes(seatId);

                    // 최종 비활성화 여부
                    const isDisabled = isLayoutDisabled || isReserved;

                    return (
                      <button
                        key={seatId}
                        type="button"
                        disabled={isDisabled}
                        className={`seat_btn
                          ${isDisabled ? 'disabled' : ''}
                          ${isReserved ? 'reserved' : ''}
                          ${isSelected ? 'selected' : ''}
                        `}
                        onClick={() => handleToggleSeat(seatId)}
                      >
                        {isReserved || isLayoutDisabled ? '✕' : seatId}
                      </button>
                    );
                  })
                )}
              </div>
            )}

            <div className="seat_actions">
              <button
                type="button"
                className="btn_close"
                onClick={() => setIsSeatModalOpen(false)}
              >
                닫기
              </button>

              <button
                type="button"
                className="btn_confirm"
                onClick={handleConfirmSeats}
                disabled={reservedSeatsLoading || reservedSeatsError}
              >
                선택하기
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Tickets;
