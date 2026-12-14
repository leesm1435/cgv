import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router';
import '../style/Notice.css'
import axios from 'axios';
function Notice() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();
  const loadData = () => {
    axios
    .get('http://localhost:9070/notice')
    .then((res) => {
      setData(res.data);
    })
    .catch((err) => console.log(err));
  }

  useEffect(() => {
    loadData();
  });
  return (
    <div>
      <main>
        <div className="noticeWrap">
        <h2>공지사항</h2>
        <input type='search' placeholder='검색어를 입력하세요.' />
          <table className='noticeTable'>
            <thead className='noticeTableHead'>
              <tr>
                <th>번호</th>
                <th>제목</th>
                <th>글쓴이</th>
                <th>날짜</th>
              </tr>
            </thead>

            <tbody>
              {
                data.map((notice) => (
                  <tr key={notice.n_no}>
                    <td>{notice.n_no}</td>
                    <td>
                      <Link to='/'>
                        {notice.n_title}
                      </Link>
                    </td>
                    <td>{notice.n_writer}</td>
                    <td>{notice.n_date.substring(0, 10)}</td>
                  </tr>
                ))
              }
            </tbody>
          </table>
          {/* <nav>
        <ul style={{ display: 'flex', gap: '8px', listStyle: 'none' }}>
          <li><button onClick={() => setPage(page - 1)} disabled={page === 1}>이전</button></li>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
            <li key={num}>
              <button
                onClick={() => setPage(num)}
                style={{ fontWeight: num === page ? 'bold' : 'normal' }}
              >
                {num}
              </button>
            </li>
          ))}

          <li><button onClick={() => setPage(page + 1)} disabled={page === totalPages}>다음</button></li>
        </ul>
      </nav> */}
        </div>
      </main>
    </div>
  )
}

export default Notice