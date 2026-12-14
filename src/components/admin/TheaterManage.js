import React, { useEffect, useState } from 'react'
// import dummy from '../../data/theater.json'
import '../../style/admin/AdminTheaters.css'
import { Link } from 'react-router-dom'
import axios from 'axios'

function TheaterManage() {
  // const [theater, setTheater] = useState(dummy)

  const [tData, setTData] = useState([])

  const loadData=()=>{
    axios
    .get('http://localhost:9070/theater')
    
    .then(res=>{setTData(res.data)})
    .catch(err=>console.log(err))
  }
  useEffect(()=>{
    loadData()
  },[])

  return (
    <div className='AdminTheaters'>
      <div className="wrap">
        <div className="search">
          <input type="search" />
        </div>
        <Link to='' className="newTheater">
          신규 극장 추가하기
        
        </Link>
      </div>
      
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>지역</th>
            <th>극장명</th>
            <th>주소</th>
            <th>시/도</th>
            <th>번호</th>
            <th>관</th>
            <th>수정,삭제</th> {/* 8컬럼 */}
          </tr>
        </thead>
        <tbody>
          {tData.slice(0,25).map((item)=>(
            <tr key={item.THEATER_ID}>
              <th>{item.THEATER_NO}</th>
              <th>{item.region}</th>
              <th>{item.NAME}</th>
              <th>{item.LOCATION}</th>
              <th>{item.CONTACT_NUMBER}</th>
              <th>{item.THEATER_ID}</th>
              <th>{item.TOTAL_HALLS}</th>
              <th className='ATbuttons'>
                <button>수정</button>
                <button>삭제</button>
              </th>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  )
}

export default TheaterManage