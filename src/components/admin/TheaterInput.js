import React, { useEffect, useState } from 'react'
import '../../style/admin/AdminTheaters.css'
import axios from 'axios'
import { Link, useNavigate, useParams } from 'react-router-dom'

const API = 'http://localhost:1234/theater'

function TheaterInput() {
  const navigate = useNavigate()
  const { ID } = useParams()          // 라우트: /admin/theaterUpdate/:ID
  const edit = Boolean(ID)            // ID가 있으면 수정, 없으면 신규 등록

  const [list, setList] = useState([])        // 서버에서 받은 전체 극장 목록
  const [form, setForm] = useState({          // 입력 폼 값
    region_no: '',
    theater_name: '',
    theater_address: '',
    theater_tel: ''
  })

  // 지역 선택 목록 (중복 제거)
  const uniqueRegions = [...new Set(list.map((t) => t.region))]

  useEffect(() => {
    axios
      .get(API)
      .then((res) => {
        setList(res.data)
        // 수정 모드: 목록에서 해당 극장을 찾아 폼에 채워 넣기
        if (ID) {
          const found = res.data.find((t) => String(t.THEATER_NO) === String(ID))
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
        <select name="region" id="region" value={form.region_no} onChange={handleChange} required>
          <option value="">지역을 선택하시오</option>
          {uniqueRegions.map((r) => (
            <option value={r} key={r}>{r}</option>
          ))}
        </select>
      </div>
      <div className="inputHolder">
        <label htmlFor="NAME">극장명</label>
        <input type="text" name="NAME" id="NAME" value={form.theater_name} onChange={handleChange} required />
      </div>
      <div className="inputHolder">
        <label htmlFor="LOCATION">주소</label>
        <input type="text" name="LOCATION" id="LOCATION" value={form.theater_address} onChange={handleChange} required />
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
