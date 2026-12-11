import React, { useState } from 'react'
import dummy from '../../data/theater.json'
import '../../style/admin/AdminTheaters.css'

function TheaterManage() {
  const [theater, setTheater] = useState(dummy)

  return (
    <div className='AdminTheaters'>
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>지역</th>
            <th>극장명</th>
            <th>주소</th>
            <th>번호</th>
            <th>관</th>
            <th>수정,삭제</th> {/* 8컬럼 */}
          </tr>
        </thead>
        <tbody>
          {theater.slice(0,15).map((item)=>(
            <tr key={item.THEATER_ID}>
              <th>{item.THEATER_NO}</th>
              <th>{item.LOCATION}</th>
              <th>{item.NAME}</th>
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