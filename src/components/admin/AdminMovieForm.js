
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

import '../../style/admin/AdminMovieForm.css';

const API_URL = 'http://localhost:9070';

const TIME_LIST = [
  '09:30', '09:45', '11:00', '12:30',
  '14:00', '15:00', '16:30', '18:00'
];

function AdminMovieForm() {
  const { no } = useParams();
  const navigate = useNavigate();

  // 수정 페이지인지 확인
  const isEdit = Boolean(no);

  // 1. 기본 상태
  const [title, setTitle] = useState('');
  const [plot, setPlot] = useState('');
  const [releaseDate, setReleaseDate] = useState('2026-08-05');
  const [rating, setRating] = useState('15세 관람가');
  const [trailerUrl, setTrailerUrl] = useState('');

  // 2. 포스터 상태
  const [posterName, setPosterName] = useState('');
  const [posters, setPosters] = useState([]);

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
  const [editLoading, setEditLoading] = useState(false);

  // 5. 오늘부터 19일 날짜 생성
  const DATE_LIST = Array.from({ length: 19 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() + index);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
  });

  // 6. 지역 및 극장 목록 가져오기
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

  // 7. 수정 페이지라면 기존 영화 정보 가져오기
  useEffect(() => {
    if (!no) return;

    const getMovieData = async () => {
      try {
        setEditLoading(true);

        // 영화 번호로 기존 영화 정보 조회
        const res = await axios.get(`${API_URL}/movie/${no}`);

        const movie = res.data.movie || res.data;

        // 영화 기본 정보 입력
        setTitle(movie.movie_title || '');
        setPlot(movie.movie_synopsis || '');

        setReleaseDate(
          movie.movie_release
            ? String(movie.movie_release).slice(0, 10)
            : ''
        );

        setRating(movie.movie_rating || '15세 관람가');
        setTrailerUrl(movie.trailer_url || '');

        // 기존 포스터 정보
        const poster = movie.movie_poster || '';

        setPosterName(poster);

        setPosters(
          poster
            ? [
                poster.startsWith('http')
                  ? poster
                  : `${process.env.PUBLIC_URL}/images/movieposter/${poster}`
              ]
            : []
        );

        // 상영 일정 및 극장 정보
        const theaterNos = (movie.selectedTheaters || []).map(Number);
        const auditoriumNos = (movie.selectedAuditoriums || []).map(Number);

        setSelectedTheaters(theaterNos);
        setSelectedAuditoriums(auditoriumNos);
        setSelectedDates(movie.selectedDates || []);
        setSelectedTimes(movie.selectedTimes || []);

        // 선택된 극장의 상영관 정보 가져오기
        const auditoriumResults = await Promise.all(
          theaterNos.map(async (theaterNo) => {
            const result = await axios.get(
              `${API_URL}/theater/${theaterNo}/auditorium`
            );

            return {
              theaterNo,
              auditoriums: result.data
            };
          })
        );

        const auditoriumMap = {};

        auditoriumResults.forEach((item) => {
          auditoriumMap[item.theaterNo] = item.auditoriums;
        });

        setAuditoriumsByTheater(auditoriumMap);

        // 첫 번째 선택 극장의 지역 선택
        const firstTheater = theaterList.find(
          (theater) => Number(theater.theater_no) === theaterNos[0]
        );

        if (firstTheater) {
          setSelectedRegion(String(firstTheater.region_no));
        }

      } catch (err) {
        console.error('영화 정보 조회 실패:', err);
        alert('영화 정보를 불러오지 못했습니다.');
      } finally {
        setEditLoading(false);
      }
    };

    // 극장 목록이 준비된 다음 실행
    if (theaterList.length > 0) {
      getMovieData();
    }
  }, [no, theaterList]);

  // 8. 지역 선택
  const handleRegionChange = (e) => {
    setSelectedRegion(e.target.value);
  };

  // 9. 극장 선택 및 해제
  const handleTheaterToggle = async (theater) => {
    const theaterNo = Number(theater.theater_no);

    if (selectedTheaters.includes(theaterNo)) {
      setSelectedTheaters((prev) =>
        prev.filter((no) => no !== theaterNo)
      );

      const auditoriumNos = (
        auditoriumsByTheater[theaterNo] || []
      ).map((item) => Number(item.auditorium_no));

      setSelectedAuditoriums((prev) =>
        prev.filter((no) => !auditoriumNos.includes(no))
      );

      return;
    }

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

  // 10. 상영관 선택 및 해제
  const handleAuditoriumToggle = (auditoriumNo) => {
    auditoriumNo = Number(auditoriumNo);

    setSelectedAuditoriums((prev) => {
      if (prev.includes(auditoriumNo)) {
        return prev.filter((no) => no !== auditoriumNo);
      }

      return [...prev, auditoriumNo];
    });
  };

  // 11. 날짜 및 시간 선택
  const handleToggle = (value, list, setList) => {
    if (list.includes(value)) {
      setList(list.filter((item) => item !== value));
    } else {
      setList([...list, value]);
    }
  };

  // 12. 포스터 파일 선택
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    // 파일 이름 저장
    setPosterName(file.name);

    // 기존 미리보기 URL 해제
    if (posters[0]?.startsWith('blob:')) {
      URL.revokeObjectURL(posters[0]);
    }

    // 화면에서만 미리보기
    setPosters([URL.createObjectURL(file)]);
  };

  // 13. 선택한 지역의 극장만 표시
  const filteredTheaters = theaterList.filter(
    (theater) => String(theater.region_no) === selectedRegion
  );

  // 14. 영화 등록 및 수정
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert('영화 제목을 입력하세요.');
      return;
    }

    if (!posterName) {
      alert('포스터 파일을 선택하세요.');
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
        trailerUrl,
        selectedTheaters,
        selectedAuditoriums,
        selectedDates,
        selectedTimes
      };

      let res;

      if (isEdit) {
        // 기존 영화 수정
        res = await axios.put(
          `${API_URL}/movie/${no}`,
          formData
        );

        alert('영화 수정이 완료되었습니다.');

      } else {
        // 신규 영화 등록
        res = await axios.post(
          `${API_URL}/movie`,
          formData
        );

        alert(
          `영화 등록이 완료되었습니다.\n상영 일정 ${res.data.screeningCount}개 등록`
        );
      }

      // 목록 페이지로 이동
      navigate('/admin/moviemanage');

    } catch (err) {
      console.error('영화 저장 실패:', err);

      alert(
        err.response?.data?.message ||
        '영화 저장 중 오류가 발생했습니다.'
      );
    } finally {
      setLoading(false);
    }
  };

  if (editLoading) {
    return <div>영화 정보를 불러오는 중입니다...</div>;
  }

  return (
    <>
      <section className="AdminMovieAdd">
        <main className="content">

          <h1>{isEdit ? '영화 정보 수정' : '신규 영화 등록'}</h1>

          <form onSubmit={handleSubmit} className="movie-form">

            {/* 포스터 */}
            <div className="poster-box">
              {posters[0] ? (
                <img src={posters[0]} alt="포스터 미리보기" />
              ) : (
                <div className="poster-empty">
                  포스터 이미지
                </div>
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
                {posterName || '선택된 파일 없음'}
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
                <option value="전체관람가">전체관람가</option>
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

            {/* 상영 극장 */}
            <div className="form-group">
              <label>상영극장</label>

              <div className="chip-group">
                {filteredTheaters.map((theater) => (
                  <button
                    key={theater.theater_no}
                    type="button"
                    className={
                      selectedTheaters.includes(Number(theater.theater_no))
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

            {/* 상영관 */}
            {selectedTheaters.map((theaterNo) => {
              const theater = theaterList.find(
                (item) => Number(item.theater_no) === theaterNo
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
                            Number(auditorium.auditorium_no)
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

            {/* 상영 날짜 */}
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

            {/* 상영 시간 */}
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

            {/* 등록 및 수정 버튼 */}
            <button
              type="submit"
              className="submit-btn"
              disabled={loading}
            >
              {loading
                ? '저장 중...'
                : isEdit
                  ? '수정'
                  : '등록'}
            </button>

          </form>
        </main>
      </section>
    </>
  );
}

export default AdminMovieForm;
