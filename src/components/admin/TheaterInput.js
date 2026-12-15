import React, { useEffect, useState } from 'react'
import '../../style/admin/AdminTheaters.css'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'

function TheaterInput() {
  const [regions, setRegions] = useState([])
  const uniqueRegions = [...new Set(regions.map((r)=> r.region))]
  const loadData = ()=>{
    axios
    .get('http://localhost:1234/theater')
    .then(res=>{setRegions(res.data)})
    .catch(err=>{console.log(err)})
  }
  useEffect(()=>{
    loadData()
  },[])
  const navigate = useNavigate()
  const [item, setItem] = useState('')
  const [theaters, setTheaters] = useState({
    region:'',
    name:'',
    location:'',
    phoneNum:''
  })
  const handleOnChange =(e)=>{
    setTheaters({
      ...theaters,
      [e.target.name]:e.target.value
    })
  }

  const handleSubmit =(e)=>{
    e.preventDefault()

    axios.post('http//localhost:1234/theater', theaters)
    .then(()=>{
      alert('극장등록이 완료되었습니다')
      navigate('/admin/theaterManage')
    })
    .catch(err=>{console.log(err)})
  }
  return (
    <form method='post' onSubmit={handleSubmit} className='TheaterInput'>
      <Link to={'/admin/theatermanage'}>뒤로가기</Link>
      <legend>신규 극장 등록</legend>
      <div className="inputHolder">
        <label htmlFor="regions">지역</label>
        <select name="region" id="regions">
          <option value={theaters.region} onChange={handleOnChange} >지역을 선택하시오</option>
          {
            uniqueRegions.map((item, i)=>(
              <option value={item} onChange={(e)=> setItem(e.target.value)} key={i}>{item}</option>
            ))
          }
        </select>
      </div>
      <div className="inputHolder">
        <label htmlFor="theatername">극장명</label>
        <input type="text" name='theatername'value={theaters.name} onChange={handleOnChange}/>
      </div>
      <div className="inputHolder">
        <label htmlFor="theaterLocation">주소</label>
        <input type="text" name='theaterLocation'value={theaters.location} onChange={handleOnChange}/>
      </div>
      <div className="inputHolder">
        <label htmlFor="theaterPNum">전화번호</label>
        <input type="text" name='theaterPNum'value={theaters.phoneNum} onChange={handleOnChange}/>
      </div>
      <button type='submit' >등록</button>
    </form>
  )
}

export default TheaterInput