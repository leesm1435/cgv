import React, { useEffect, useState } from 'react'
// import dummy from '../../data/theater.json'
import '../../style/admin/AdminTheaters.css'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

function TheaterManage() {
  // const [theater, setTheater] = useState(dummy)
  const navigate = useNavigate()
  const [tData, setTData] = useState([])

  const loadData=()=>{
    axios
    .get('http://localhost:9070/theater')
    
    .then(res=>{setTData(res.data.theaters)})
    .catch(err=>console.log(err))
  }
  useEffect(()=>{
    loadData()
  },[])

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
  const delData=(id)=>{
    if(window.confirm('정말로 삭제하시겠습니까?')){
      axios.delete(`http://localhost:9070/theater/${id}`)
      .then(()=>{
        alert('삭제가 성공적으로 되었습니다.')
        loadData()
      })
      .catch((err)=>{console.log(err)})
    }
  }
  const [searchInput, setSearchInput] = useState('')
  const [keyword, setKeyword] = useState('')
  const handleSearch = ()=>{
    setKeyword(searchInput)
    setCurrentPage(1)
  }
  const handleKeydown =(e)=>{
    if(e.key=='Enter'){
      handleSearch()
    }
  }

  const filterdData = tData.filter(data=>data.theater_name.toLowerCase().includes(keyword.toLowerCase()))
  const [currentPage, setCurrentPage] = useState(1)
  const itemPerPage = 20

  const indexOfLast = currentPage*itemPerPage
  const indexOfFirst =  indexOfLast-itemPerPage

  const totalPage = Math.ceil(filterdData.length/itemPerPage)
  const currentItem = filterdData.slice(indexOfFirst, indexOfLast)
  
  let startPage = Math.max(1, currentPage-4)
  let lastPage = Math.min(totalPage, startPage+4)

  const pageNumbers = Array.from({length:lastPage - startPage + 1}, (_,i)=>startPage+i)
  return (
    <main>
      <section className='AdminTheaters'>
        <h1>극장 관리 페이지</h1>
        <div className='table_top'>
          <input type='search' placeholder='검색어를 입력하세요. (상영관명)' 
          value={searchInput}
          onKeyDown={handleKeydown}
          onChange={(e)=>setSearchInput(e.target.value)}/>
          <Link to='/admin/theaterinput' className='newTheater'>신규 극장 등록</Link>
        </div>
        <table>
          <caption>극장 테이블</caption>
          <thead>
            <tr>
              <th>No</th>
              <th>지역</th>
              <th>극장명</th>
              <th>주소</th>
              <th>번호</th>
              <th>관리</th>
            </tr>
          </thead>
          <tbody>
            {currentItem.map((item)=>(
              <tr key={item.theater_no}>
                <td>{item.theater_no}</td>
                <td>{regions[item.region_no]}</td>
                <td>{item.theater_name}</td>
                <td>{item.theater_address}</td>
                <td>{item.theater_tel}</td>
                <td>
                  <button className='btn theater_update_btn' onClick={()=>{navigate(`/admin/TheaterUpdate/${item.theater_no}`)}}>수정</button>
                  &nbsp;
                  <button className='btn theater_delete_btn' onClick={()=>delData(item.theater_no)}>삭제</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="pagination">

        <button className={`pageBtn ${currentPage<=1? '':'on'}`}
          disabled={currentPage === 1}
          onClick={()=>{setCurrentPage(currentPage-1)}}>이전</button>
        {
          pageNumbers.map(numbers=>(
            <button className={`pageBtn ${currentPage === numbers ? 'on':''}`} onClick={(e)=>{setCurrentPage(numbers)}}
            key={numbers}
            >
              {numbers}
            </button>
          ))
        }

        <button 
        onClick={()=>{setCurrentPage(currentPage+1)}}
        className={`pageBtn ${currentPage>=totalPage? '':'on'}`}
        disabled={currentPage === totalPage}>다음</button>
        {/* <div>{currentPage}/{totalPage}</div> */}
        </div>
      </section>
    </main>
  )
}

export default TheaterManage