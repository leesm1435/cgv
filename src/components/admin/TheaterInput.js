import React, { useEffect, useState } from 'react'
import '../../style/admin/AdminTheaters.css'
import axios from 'axios'

function TheaterInput() {
  const [regions, setRegions] = useState([])
  const uniqueRegions = [...new Set(regions.map((r)=> r.region))]
  const loadData = ()=>{
    axios
    .get('http://localhost:9070/theater')
    .then(res=>{setRegions(res.data)})
    .catch(err=>{console.log(err)})
  }
  useEffect(()=>{
    loadData()
  },[])
  const [item, setItem] = useState('')
  return (
    <div className='TheaterInput'>
      <div className="inputHolder">
        <label htmlFor="regions">지역</label>
        <select name="region" id="regions">
          <option value="" >지역을 선택하시오</option>
          {
            uniqueRegions.map((item, i)=>(
              <option value={item} onChange={(e)=> setItem(e.target.value)} key={i}>{item}</option>
            ))
          }
        </select>
      </div>
      <div className="inputHolder">
        <label htmlFor="theatername">극장명</label>
        <input type="text" id='theatername' />
      </div>
      <div className="inputHolder">
        <label htmlFor="theaterLocation">주소</label>
        <input type="text" id='theaterLocation' />
      </div>
      <div className="inputHolder">
        <label htmlFor="theaterPNum">전화번호</label>
        <input type="text" id='theaterPNum' />
      </div>
    </div>
  )
}

export default TheaterInput