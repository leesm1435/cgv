import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router';

const regionNames = [
  '서울',
  '경기',
  '인천',
  '강원',
  '대전/충청',
  '대구',
  '부산/울산',
  '경상',
  '광주/전라/제주'
];

function TheatersAll() {
  const [theaters, setTheaters] = useState([]);
  const [selectedId, setSelectedId] = useState(1);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // 극장 데이터 가져오기
  useEffect(() => {
    axios.get('http://localhost:9070/theater')
      .then((res) => {
        console.log('극장 데이터:', res.data);

        // 백엔드 응답이 배열인지 확인
        const theaterData = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data.theaters)
            ? res.data.theaters
            : [];

        setTheaters(theaterData);
      })
      .catch((err) => {
        console.log('극장 데이터 조회 오류:', err);
        setTheaters([]);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className='theatersAllWrap'>
      <ul className='theaterCity'>
        {regionNames.map((regionName, index) => {
          const regionNo = index + 1;

          // 선택한 지역의 극장만 필터링
          const filteredTheaters = theaters.filter(
            (t) => Number(t.region_no) === regionNo
          );

          return (
            <li
              key={regionNo}
              className={`theaterName ${
                regionNo === selectedId ? 'on' : ''
              }`}
            >
              <button
                type='button'
                onClick={() => setSelectedId(regionNo)}
              >
                {regionName}
              </button>

              {regionNo === selectedId && (
                <ul className='nameWrap'>
                  {loading ? (
                    <li>극장 정보를 불러오는 중입니다.</li>
                  ) : filteredTheaters.length > 0 ? (
                    filteredTheaters.map((t) => (
                      <li
                        key={t.theater_no}
                        onClick={() => navigate('/404')}
                      >
                        {t.theater_name}
                      </li>
                    ))
                  ) : (
                    <li>등록된 극장이 없습니다.</li>
                  )}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default TheatersAll;