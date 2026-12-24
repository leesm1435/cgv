
import React, { useEffect, useState } from 'react';
import { Link } from "react-router-dom";
import axios from 'axios';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faTicket,
  faClapperboard,
  faCalendarDays,
  faCouch,
  faTv,
  faUser,
  faChair,
  faCircleCheck,
  faChevronLeft,
  faTrash
} from '@fortawesome/free-solid-svg-icons';

import './TicketInfo.css';

const API_URL = 'http://localhost:9070';

function TicketInfo() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancelLoading, setCancelLoading] = useState(null);

  // 페이지네이션
  const [currentPage, setCurrentPage] = useState(1);
  const itemPerPage = 1;

  // 예매 내역 불러오기
  useEffect(() => {
    const getBookings = async () => {
      const userId = localStorage.getItem('username');

      if (!userId) {
        setError('로그인이 필요합니다.');
        setLoading(false);
        return;
      }

      try {
        const response = await axios.get(
          `${API_URL}/bookings/${encodeURIComponent(userId)}`
        );

        setBookings(response.data);
      } catch (error) {
        console.error('예매 정보 조회 실패:', error);
        setError('예매 정보를 불러오지 못했습니다.');
      } finally {
        setLoading(false);
      }
    };

    getBookings();
  }, []);

  // 예매 취소
  const handleCancelBooking = async (booking) => {
    const check = window.confirm(
      `정말 예매를 취소하시겠습니까?\n\n영화: ${booking.movie_title}\n티켓번호: ${booking.ticket_no}`
    );

    if (!check) return;

    const userId = localStorage.getItem('username');

    if (!userId) {
      alert('로그인이 필요합니다.');
      return;
    }

    try {
      setCancelLoading(booking.booking_no);

      await axios.delete(
        `${API_URL}/bookings/${booking.booking_no}`,
        {
          data: {
            user_id: userId
          }
        }
      );

      // 취소된 예매 내역 제거
      const updatedBookings = bookings.filter(
        (item) => item.booking_no !== booking.booking_no
      );

      setBookings(updatedBookings);

      // 현재 페이지에 예매 내역이 없으면 이전 페이지로 이동
      const updatedTotalPage = Math.ceil(
        updatedBookings.length / itemPerPage
      );

      if (currentPage > updatedTotalPage && updatedTotalPage > 0) {
        setCurrentPage(updatedTotalPage);
      }

      alert('예매가 취소되었습니다.');
    } catch (error) {
      console.error('예매 취소 실패:', error);

      if (error.response?.status === 404) {
        alert('예매 내역을 찾을 수 없습니다.');
      } else {
        alert(
          error.response?.data?.message ||
          '예매 취소에 실패했습니다. 다시 시도해주세요.'
        );
      }
    } finally {
      setCancelLoading(null);
    }
  };

  // 페이지네이션 계산
  const indexOfLast = currentPage * itemPerPage;
  const indexOfFirst = indexOfLast - itemPerPage;

  // 현재 페이지에 표시할 예매 내역
  const currentBookings = bookings.slice(
    indexOfFirst,
    indexOfLast
  );

  // 전체 페이지 수
  const totalPage = Math.ceil(bookings.length / itemPerPage);

  // 현재 페이지에 따라 페이지 번호 5개 표시
  const startPage = Math.max(
    1,
    Math.min(currentPage - 2, totalPage - 4)
  );

  const lastPage = Math.min(totalPage, startPage + 4);

  const pageNumbers = Array.from(
    { length: Math.max(0, lastPage - startPage + 1) },
    (_, i) => startPage + i
  );

  return (
    <section className='ticketinfo'>
      <div className='ticketinfo_inner'>

        <Link to="/">
          <p className='back'>
            <FontAwesomeIcon icon={faChevronLeft} />
            메인으로
          </p>
        </Link>

        <img
          src={`${process.env.PUBLIC_URL}/images/Logo.png`}
          alt='CGV 로고'
        />

        {loading ? (
          <p>예매 정보를 불러오는 중입니다.</p>
        ) : error ? (
          <p>{error}</p>
        ) : bookings.length === 0 ? (
          <p>예매 내역이 없습니다.</p>
        ) : (
          currentBookings.map((booking) => (
            <div className='box' key={booking.booking_no}>

              {/* 영화 포스터 */}
              <img
                src={`${process.env.PUBLIC_URL}/images/movieposter/${booking.movie_poster}`}
                alt={booking.movie_title}
              />

              <div>
                <h2>
                  예매정보 확인
                  <FontAwesomeIcon icon={faCircleCheck} />
                </h2>

                <p>
                  <span className='icon'>
                    <FontAwesomeIcon icon={faTicket} />
                    티켓번호 :
                  </span>
                  <span>{booking.ticket_no}</span>
                </p>

                <p>
                  <span className='icon'>
                    <FontAwesomeIcon icon={faClapperboard} />
                    영화 :
                  </span>
                  <span>{booking.movie_title}</span>
                </p>

                <p>
                  <span className='icon'>
                    <FontAwesomeIcon icon={faCalendarDays} />
                    날짜 및 상영시간 :
                  </span>
                  <span>
                    {booking.screening_date?.split('T')[0]}{' '}
                    {String(booking.screening_time).slice(0, 5)}
                  </span>
                </p>

                <p>
                  <span className='icon'>
                    <FontAwesomeIcon icon={faCouch} />
                    극장 :
                  </span>
                  <span>{booking.theater_name} CGV</span>
                </p>

                <p>
                  <span className='icon'>
                    <FontAwesomeIcon icon={faTv} />
                    상영관 :
                  </span>
                  <span>{booking.auditorium_name}</span>
                </p>

                <p>
                  <span className='icon'>
                    <FontAwesomeIcon icon={faUser} />
                    인원 :
                  </span>
                  <span>{booking.people_count}명</span>
                </p>

                <p>
                  <span className='icon'>
                    <FontAwesomeIcon icon={faChair} />
                    좌석번호 :
                  </span>
                  <span>{booking.seat_no}</span>
                </p>

                {/* 예매 취소 버튼 */}
                <button
                  type="button"
                  className="booking_cancel_btn"
                  onClick={() => handleCancelBooking(booking)}
                  disabled={cancelLoading === booking.booking_no}
                >
                  <FontAwesomeIcon icon={faTrash} />
                  {cancelLoading === booking.booking_no
                    ? '취소 중...'
                    : '예매 취소'}
                </button>
              </div>
            </div>
          ))
        )}

      </div>

      {/* 페이지네이션 */}
      {!loading && !error && bookings.length > 0 && (
        <div className="pagination">

          <button
            className="page_move_btn"
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
          >
            이전
          </button>

          {pageNumbers.map((num) => (
            <button
              key={num}
              className={currentPage === num ? 'active' : ''}
              onClick={() => setCurrentPage(num)}
            >
              {num}
            </button>
          ))}

          <button
            className="page_move_btn"
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPage || totalPage === 0}
          >
            다음
          </button>

        </div>
      )}
    </section>
  );
}

export default TicketInfo;
