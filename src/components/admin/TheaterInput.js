import React, { useEffect, useState } from 'react'
import '../../style/admin/AdminTheaters.css'
import axios from 'axios'
import { Link, useNavigate, useParams } from 'react-router-dom'

const API = 'http://localhost:9070/theater'

const regions = {
  1: '서울',
  2: '경기',
  3: '인천',
  4: '강원',
  5: '대전/충청',
  6: '대구',
  7: '부산/울산',
  8: '경상',
  9: '광주/전라/제주'
}

function TheaterInput() {
  const navigate = useNavigate()
  const { ID } = useParams()          // 라우트: /admin/theaterUpdate/:ID
  const edit = Boolean(ID)            // ID가 있으면 수정, 없으면 신규 등록

  const [form, setForm] = useState({          // 입력 폼 값
    region_no: '',
    theater_name: '',
    theater_address: '',
    theater_tel: ''
  })
  useEffect(() => {
    axios
      .get(API)
      .then((res) => {
        // 수정 모드: 목록에서 해당 극장을 찾아 폼에 채워 넣기
        if (ID) {
          const found = res.data.theaters.find((t) => String(t.theater_no) === String(ID))
          if (found) {
            setForm({
              region_no: found.region_no,
              theater_name: found.theater_name,
              theater_address: found.theater_address,
              theater_tel: found.theater_tel
            })
          }
        }
      })
      .catch((err) => console.log(err))
  }, [ID])

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (edit) {
      axios
        .put(`${API}/${ID}`, form)
        .then(() => {
          alert('수정이 완료되었습니다')
          navigate('/admin/theatermanage')
        })
        .catch((err) => console.log(err))
    } else {
      axios
        .post(API, form)
        .then(() => {
          alert('극장등록이 완료되었습니다')
          navigate('/admin/theatermanage')
        })
        .catch((err) => console.log(err))
    }
  }

  return (
    <form onSubmit={handleSubmit} className='TheaterInput'>
      <Link to='/admin/theatermanage'>뒤로가기</Link>
      <legend>{edit ? '극장 정보 수정' : '신규 극장 등록'}</legend>
      <div className="inputHolder">
        <label htmlFor="region">지역</label>
        <select name="region_no" id="region" value={form.region_no} onChange={handleChange} required>
          <option value="">지역을 선택하시오</option>
          {Object.entries(regions).map(([no, name]) => (
            <option value={no} key={no}>{name}</option>
          ))}
        </select>
      </div>
      <div className="inputHolder">
        <label htmlFor="NAME">극장명</label>
        <input type="text" name="theater_name" id="NAME" value={form.theater_name} onChange={handleChange} required />
      </div>
      <div className="inputHolder">
        <label htmlFor="LOCATION">주소</label>
        <input type="text" name="theater_address" id="LOCATION" value={form.theater_address} onChange={handleChange} required />
      </div>
      <div className="inputHolder">
        <label htmlFor="theater_tel">전화번호</label>
        <input type="text" name="theater_tel" id="theater_tel" value={form.theater_tel} onChange={handleChange} required />
      </div>
      <button type='submit'>{edit ? '수정' : '등록'}</button>
    </form>
  )
}

export default TheaterInput
