import { useState } from 'react';
import '../../style/admin/AdminMovieAdd.css';

const THEATER_LIST = [
  '강남', '주안역', '인천터미널', '건대입구', '도원',
  '부평', '송도타임스페이스', '대구', '계양', '동대구'
];

const DATE_LIST = [
  '8/5', '8/6', '8/7', '8/8', '8/9', '8/10', '8/11', '8/12', '8/13',
  '8/14', '8/15', '8/16', '8/17', '8/18', '8/19', '8/20', '8/21', '8/22', '8/23'
];

const TIME_LIST = [
  '09:30', '09:45', '11:00', '12:30', '14:00', '15:00', '16:30', '18:00'
];

function AdminMovieAdd() {
  // 1. 기본 상태
  const [title, setTitle] = useState('');
  const [plot, setPlot] = useState('');
  const [releaseDate, setReleaseDate] = useState('2026-08-05');
  const [rating, setRating] = useState('15세 관람가');
  const [trailerUrl, setTrailerUrl] = useState('');

  // 2. 포스터 파일명 & 미리보기 이미지 상태
  const posterDefault = `${process.env.PUBLIC_URL}/images/Movies01.png`;
  const [posterName, setPosterName] = useState('Movies01.png');
  const [posters, setPosters] = useState([posterDefault]);

  // 3. 버튼 선택 상태 (여러 개 선택 가능하도록 배열로 관리)
  const [selectedTheaters, setSelectedTheaters] = useState([]);
  const [selectedDates, setSelectedDates] = useState([]);
  const [selectedTimes, setSelectedTimes] = useState([]);

  // 버튼 클릭 시 선택/해제 토글 함수
  const handleToggle = (value, list, setList) => {
    if (list.includes(value)) {
      setList(list.filter((item) => item !== value));
    } else {
      setList([...list, value]);
    }
  };

  // 이미지 파일 선택 시 미리보기 생성
  const handleFileChange = (e) => {
  const file = e.target.files?.[0];
  if (!file) return;

  setPosterName(file.name);
  setPosters([URL.createObjectURL(file)]);
};

  // 등록 버튼 눌렀을 때 (DB 연결 전 임시 확인용)
  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = {
      title,
      plot,
      releaseDate,
      rating,
      trailerUrl,
      selectedTheaters,
      selectedDates,
      selectedTimes,
    };

    console.log('입력된 영화 데이터:', formData);
    alert('서식 입력 확인 완료');
  };

  return (
    <>
      {/* 상단 헤더 */}
      <section className='AdminMovieAdd'>
        {/* 메인 등록 폼 */}
        <main className="content">
          <h2>신규 영화 등록</h2>

          <form onSubmit={handleSubmit} className="movie-form">
            {/* 포스터*/}
            <div className="poster-box">
              {posters[0] ? (
                <img src={posters[0]} alt='포스터' />
              ) : (
                <span>포스터</span>
              )}
            </div>

            <div className="file-input-row">
              <label htmlFor="posterUpload" className="file-btn">파일선택</label>
              <input
                id="posterUpload"
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileChange}
                hidden
              />
              <span className="file-name">{posterName}</span>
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
              <select value={rating} onChange={(e) => setRating(e.target.value)}>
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

            {/* 상영극장 버튼 */}
            <div className="form-group">
              <label>상영극장</label>
              <div className="chip-group">
                {THEATER_LIST.map((theater) => (
                  <button
                    key={theater}
                    type="button"
                    className={selectedTheaters.includes(theater) ? 'chip active' : 'chip'}
                    onClick={() => handleToggle(theater, selectedTheaters, setSelectedTheaters)}
                  >
                    {theater}
                  </button>
                ))}
              </div>
            </div>

            {/* 상영날짜 버튼 */}
            <div className="form-group">
              <label>상영날짜</label>
              <div className="chip-group">
                {DATE_LIST.map((date) => (
                  <button
                    key={date}
                    type="button"
                    className={selectedDates.includes(date) ? 'chip active' : 'chip'}
                    onClick={() => handleToggle(date, selectedDates, setSelectedDates)}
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
                    className={selectedTimes.includes(time) ? 'chip active' : 'chip'}
                    onClick={() => handleToggle(time, selectedTimes, setSelectedTimes)}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <button type="submit" className="submit-btn">등록</button>
          </form>
        </main>
    </section>
    </>
  );
}

export default AdminMovieAdd;