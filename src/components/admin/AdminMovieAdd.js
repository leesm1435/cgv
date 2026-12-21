
import { useEffect, useState } from 'react';
import axios from 'axios';

import '../../style/admin/AdminMovieAdd.css';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:9070';

const TIME_LIST = [
  '09:30', '09:45', '11:00', '12:30',
  '14:00', '15:00', '16:30', '18:00'
];

function AdminMovieAdd() {
  // 1. 기본 상태
  const [title, setTitle] = useState('');
  const [plot, setPlot] = useState('');
  const [releaseDate, setReleaseDate] = useState('2026-08-05');
  const [rating, setRating] = useState('15세 관람가');
  const [trailerUrl, setTrailerUrl] = useState('');

  // 2. 포스터 파일명 및 미리보기 이미지 상태
  const posterDefault = `${process.env.PUBLIC_URL}/images/Movies01.png`;
  const [posterName, setPosterName] = useState('Movies01.png');
  const [posters, setPosters] = useState([posterDefault]);

  // 3. 지역 및 극장 목록
  const [regionList, setRegionList] = useState([]);
  const [theaterList, setTheaterList] = useState([]);
  const [selectedRegion, setSelectedRegion] = useState('');

  // 4. 선택 상태
  const [selectedTheaters, setSelectedTheaters] = useState([]);
  const [auditoriumsByTheater, setAuditoriumsByTheater] = useState({});
  const [selectedAuditoriums, setSelectedAuditoriums] = useState([]);
  const [selectedDates, setSelectedDates] = useState([]);
  const [selectedTimes, setSelectedTimes] = useState([]);

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  // 5. 오늘부터 19일 날짜 생성
  const DATE_LIST = Array.from({ length: 19 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() + index);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  });

  // 6. 지역 및 극장 목록 DB에서 가져오기
  useEffect(() => {
    const getTheaterList = async () => {
      try {
        const res = await axios.get(`${API_URL}/theater`);

        setRegionList(res.data.regions);
        setTheaterList(res.data.theaters);
      } catch (err) {
        console.error('극장 목록 조회 실패:', err);
        alert('극장 목록을 불러오지 못했습니다.');
      }
    };

    getTheaterList();
  }, []);

  // 7. 지역 선택
  const handleRegionChange = (e) => {
    setSelectedRegion(e.target.value);
  };

  // 8. 극장 선택 및 해제
  const handleTheaterToggle = async (theater) => {
    const theaterNo = theater.theater_no;

    // 이미 선택된 극장이라면 선택 해제
    if (selectedTheaters.includes(theaterNo)) {
      setSelectedTheaters((prev) =>
        prev.filter((no) => no !== theaterNo)
      );

      // 해당 극장의 상영관 선택도 해제
      const auditoriumNos = (
        auditoriumsByTheater[theaterNo] || []
      ).map((item) => item.auditorium_no);

      setSelectedAuditoriums((prev) =>
        prev.filter((no) => !auditoriumNos.includes(no))
      );

      return;
    }

    // 선택된 극장이 아니라면 상영관 목록 조회
    try {
      const res = await axios.get(
        `${API_URL}/theater/${theaterNo}/auditorium`
      );

      setAuditoriumsByTheater((prev) => ({
        ...prev,
        [theaterNo]: res.data
      }));

      setSelectedTheaters((prev) => [...prev, theaterNo]);
    } catch (err) {
      console.error('상영관 목록 조회 실패:', err);
      alert('상영관 목록을 불러오지 못했습니다.');
    }
  };

  // 9. 상영관 선택 및 해제
  const handleAuditoriumToggle = (auditoriumNo) => {
    setSelectedAuditoriums((prev) => {
      if (prev.includes(auditoriumNo)) {
        return prev.filter((no) => no !== auditoriumNo);
      }

      return [...prev, auditoriumNo];
    });
  };

  // 10. 날짜 및 시간 선택/해제
  const handleToggle = (value, list, setList) => {
    if (list.includes(value)) {
      setList(list.filter((item) => item !== value));
    } else {
      setList([...list, value]);
    }
  };

  // 11. 이미지 파일 선택 시 미리보기 생성
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    // 실제 파일은 업로드하지 않고 이름만 저장
    setPosterName(file.name);

    // 현재 화면에서만 미리보기
    setPosters([URL.createObjectURL(file)]);
  };

  // 12. 선택한 지역의 극장만 표시
  const filteredTheaters = theaterList.filter(
    (theater) => String(theater.region_no) === selectedRegion
  );

  // 13. 영화 등록 및 상영 일정 DB 저장
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert('영화 제목을 입력하세요.');
      return;
    }

    if (selectedAuditoriums.length === 0) {
      alert('상영관을 선택하세요.');
      return;
    }

    if (selectedDates.length === 0) {
      alert('상영 날짜를 선택하세요.');
      return;
    }

    if (selectedTimes.length === 0) {
      alert('상영 시간을 선택하세요.');
      return;
    }

    try {
      setLoading(true);

      const formData = {
        title,
        plot,
        releaseDate: releaseDate || null,
        rating,
        posterName,
        selectedAuditoriums,
        selectedDates,
        selectedTimes
      };

      const res = await axios.post(
        `${API_URL}/movie`,
        formData
      );

      alert(
        `영화 등록이 완료되었습니다.\n상영 일정 ${res.data.screeningCount}개 등록`
      );

      // 등록 완료 후 입력값 초기화
      setTitle('');
      setPlot('');
      setReleaseDate('');
      setRating('15세 관람가');
      setTrailerUrl('');

      setPosterName('Movies01.png');
      setPosters([posterDefault]);

      setSelectedRegion('');
      setSelectedTheaters([]);
      setAuditoriumsByTheater({});
      setSelectedAuditoriums([]);
      setSelectedDates([]);
      setSelectedTimes([]);

    } catch (err) {
      console.error('영화 등록 실패:', err);

      alert(
        err.response?.data?.message ||
        '영화 등록 중 오류가 발생했습니다.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* 상단 헤더 */}
      <section className="AdminMovieAdd">

        {/* 메인 등록 폼 */}
        <main className="content">
          <h1>신규 영화 등록</h1>

          <form onSubmit={handleSubmit} className="movie-form">

            {/* 포스터 */}
            <div className="poster-box">
              {posters[0] ? (
                <img src={posters[0]} alt="포스터" />
              ) : (
                <span>포스터</span>
              )}
            </div>

            <div className="file-input-row">
              <label htmlFor="posterUpload" className="file-btn">
                파일선택
              </label>

              <input
                id="posterUpload"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                hidden
              />

              <span className="file-name">
                {posterName}
              </span>
            </div>

            {/* 제목 */}
            <div className="form-group">
              <label>제목</label>

              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="영화 제목을 입력하세요"
              />
            </div>

            {/* 줄거리 */}
            <div className="form-group">
              <label>줄거리</label>

              <textarea
                rows="6"
                value={plot}
                onChange={(e) => setPlot(e.target.value)}
                placeholder="줄거리를 입력하세요"
              />
            </div>

            {/* 개봉일 */}
            <div className="form-group">
              <label>개봉일</label>

              <input
                type="date"
                value={releaseDate}
                onChange={(e) => setReleaseDate(e.target.value)}
              />
            </div>

            {/* 상영 등급 */}
            <div className="form-group">
              <label>상영 등급</label>

              <select
                value={rating}
                onChange={(e) => setRating(e.target.value)}
              >
                <option value="전체 관람가">전체 관람가</option>
                <option value="12세 관람가">12세 관람가</option>
                <option value="15세 관람가">15세 관람가</option>
                <option value="청소년 관람불가">청소년 관람불가</option>
              </select>
            </div>

            {/* 예고편 링크 */}
            <div className="form-group">
              <label>예고편 링크</label>

              <input
                type="url"
                value={trailerUrl}
                onChange={(e) => setTrailerUrl(e.target.value)}
                placeholder="https://www.youtube.com/..."
              />
            </div>

            {/* 지역 선택 */}
            <div className="form-group">
              <label>지역 선택</label>

              <select
                value={selectedRegion}
                onChange={handleRegionChange}
              >
                <option value="">지역을 선택하세요</option>

                {regionList.map((region) => (
                  <option
                    key={region.region_no}
                    value={region.region_no}
                  >
                    {region.region_name}
                  </option>
                ))}
              </select>
            </div>

            {/* 상영극장 버튼 */}
            <div className="form-group">
              <label>상영극장</label>

              <div className="chip-group">
                {filteredTheaters.map((theater) => (
                  <button
                    key={theater.theater_no}
                    type="button"
                    className={
                      selectedTheaters.includes(theater.theater_no)
                        ? 'chip active'
                        : 'chip'
                    }
                    onClick={() => handleTheaterToggle(theater)}
                  >
                    {theater.theater_name}
                  </button>
                ))}
              </div>
            </div>

            {/* 상영관 버튼 */}
            {selectedTheaters.map((theaterNo) => {
              const theater = theaterList.find(
                (item) => item.theater_no === theaterNo
              );

              const auditoriums =
                auditoriumsByTheater[theaterNo] || [];

              return (
                <div className="form-group" key={theaterNo}>
                  <label>
                    {theater?.theater_name} 상영관
                  </label>

                  <div className="chip-group">
                    {auditoriums.map((auditorium) => (
                      <button
                        key={auditorium.auditorium_no}
                        type="button"
                        className={
                          selectedAuditoriums.includes(
                            auditorium.auditorium_no
                          )
                            ? 'chip active'
                            : 'chip'
                        }
                        onClick={() =>
                          handleAuditoriumToggle(
                            auditorium.auditorium_no
                          )
                        }
                      >
                        {auditorium.auditorium_name}
                        {' '}
                        ({auditorium.auditorium_type})
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* 상영날짜 버튼 */}
            <div className="form-group">
              <label>상영날짜</label>

              <div className="chip-group">
                {DATE_LIST.map((date) => (
                  <button
                    key={date}
                    type="button"
                    className={
                      selectedDates.includes(date)
                        ? 'chip active'
                        : 'chip'
                    }
                    onClick={() =>
                      handleToggle(date, selectedDates, setSelectedDates)
                    }
                  >
                    {date}
                  </button>
                ))}
              </div>
            </div>

            {/* 상영시간 버튼 */}
            <div className="form-group">
              <label>상영시간</label>

              <div className="chip-group">
                {TIME_LIST.map((time) => (
                  <button
                    key={time}
                    type="button"
                    className={
                      selectedTimes.includes(time)
                        ? 'chip active'
                        : 'chip'
                    }
                    onClick={() =>
                      handleToggle(time, selectedTimes, setSelectedTimes)
                    }
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* 등록 버튼 */}
            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
              onClick={() => navigate('/admin/moviemanage')}
            >
              {loading ? '등록 중...' : '등록'}
            </button>

          </form>
        </main>
      </section>
    </>
  );
}

export default AdminMovieAdd;
