
import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router';
import axios from 'axios';
import './MainNotice.css';

function MainNotice() {
  const navigate = useNavigate();

  const [noticeList, setNoticeList] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [transition, setTransition] = useState(true);

  const slideHeight = 45;

  // 공지사항 목록 조회
  useEffect(() => {
    axios.get('http://localhost:9070/notice')
      .then((res) => {
        setNoticeList(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        console.log('공지사항 조회 오류:', err);
      });
  }, []);

  // 3초마다 다음 공지사항 표시
  useEffect(() => {
    if (noticeList.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, [noticeList]);

  // 마지막 공지사항 다음 첫 번째 공지사항으로 이동
  const handleTransitionEnd = (e) => {
    if (
      e.propertyName === 'transform' &&
      currentIndex >= noticeList.length
    ) {
      setTransition(false);
      setCurrentIndex(0);
    }
  };

  // 애니메이션 초기화
  useEffect(() => {
    if (!transition) {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTransition(true);
        });
      });
    }
  }, [transition]);

  // 공지사항 상세 페이지 이동
  const handleNoticeClick = (n_no) => {
    navigate(`/notice/${n_no}`);
  };

  // 날짜 형식 변경
  const formatDate = (date) => {
    return date ? String(date).substring(0, 10) : '';
  };

  return (
    <div className="MainNotice">

      {/* 헤더 위 더보기 */}
      <div className="notice_top">
        <Link to="/notice">더보기 +</Link>
      </div>

      {/* 공지사항 헤더 */}
      <div className="notice_header">
        <span className="notice_no">번호</span>
        <span className="notice_title">공지사항</span>
        <span className="notice_date">날짜</span>
      </div>

      {/* 공지사항 슬라이드 */}
      <div className="notice_slide">

        {noticeList.length > 0 ? (
          <ul
            className="notice_slide_inner"
            style={{
              transform: `translateY(-${currentIndex * slideHeight}px)`,
              transition: transition
                ? 'transform 0.5s ease'
                : 'none'
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {noticeList.map((notice) => (
              <li
                key={notice.n_no}
                onClick={() => handleNoticeClick(notice.n_no)}
              >
                <span className="notice_no">
                  {notice.n_no}
                </span>

                <span className="notice_title">
                  {notice.n_title}
                </span>

                <span className="notice_date">
                  {formatDate(notice.n_date)}
                </span>
              </li>
            ))}

            {/* 첫 번째 공지사항 복사 */}
            {noticeList.length > 1 && (
              <li
                key="notice_first"
                onClick={() => handleNoticeClick(noticeList[0].n_no)}
              >
                <span className="notice_no">
                  {noticeList[0].n_no}
                </span>

                <span className="notice_title">
                  {noticeList[0].n_title}
                </span>

                <span className="notice_date">
                  {formatDate(noticeList[0].n_date)}
                </span>
              </li>
            )}
          </ul>
        ) : (
          <p>등록된 공지사항이 없습니다.</p>
        )}

      </div>
    </div>
  );
}

export default MainNotice;
