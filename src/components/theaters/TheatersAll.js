import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router'

const regionNames = ['서울', '경기', '인천', '강원', '대전/충청', '대구', '부산/울산', '경상', '광주/전라/제주']

function TheatersAll() {
  const [theaters, setTheaters] = useState([])
  const [selectedId, setSelectedId] = useState(1)
  const navigate = useNavigate()

  useEffect(() => {
    axios.get('http://localhost:9070/theater')
      .then(res => setTheaters(res.data.theaters))
      .catch(err => console.log(err))
  }, [])

  return (
    <div className='theatersAllWrap'>
      <ul className='theaterCity'>
        {regionNames.map((regionName, index) => {
          const regionNo = index + 1
          return (
            <li key={regionNo} className={`theaterName ${regionNo === selectedId ? 'on' : ''}`}>
              <button type='button' onClick={() => setSelectedId(regionNo)}>{regionName}</button>
              {regionNo === selectedId && (
                <ul className='nameWrap'>
                  {theaters
                        .filter(t => t.region_no === regionNo)
                    .map(t => (
                      <li key={t.theater_no} onClick={() => navigate('/404')}>
                        {t.theater_name}
                      </li>
                    ))}
                </ul>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default TheatersAll
