import React from 'react'
import '../style/Notice.css'
function Notice() {
  return (
    <div>
      <main>
        <div className="noticeWrap">
        <h2>공지사항</h2>
          <table className='noticeTable'>
            <thead className='noticeTableHead'>
              <tr>
                <th>번호</th>
                <th>제목</th>
                <th>글쓴이</th>
                <th>날짜</th>
              </tr>
            </thead>
            <tbody className='noticeTableBody'>
              <tr>
                <th>1</th>
                <th>제목제목제목제목제목</th>
                <th>글쓴이</th>
                <th>2020-02-20</th>
              </tr>
              <tr>
                <th>1</th>
                <th>제목제목제목제목제목</th>
                <th>글쓴이</th>
                <th>2020-02-20</th>
              </tr>
              <tr>
                <th>1</th>
                <th>제목제목제목제목제목</th>
                <th>글쓴이</th>
                <th>2020-02-20</th>
              </tr>
              <tr>
                <th>1</th>
                <th>제목제목제목제목제목</th>
                <th>글쓴이</th>
                <th>2020-02-20</th>
              </tr>
              <tr>
                <th>1</th>
                <th>제목제목제목제목제목</th>
                <th>글쓴이</th>
                <th>2020-02-20</th>
              </tr>
              <tr>
                <th>1</th>
                <th>제목제목제목제목제목</th>
                <th>글쓴이</th>
                <th>2020-02-20</th>
              </tr>
              <tr>
                <th>1</th>
                <th>제목제목제목제목제목</th>
                <th>글쓴이</th>
                <th>2020-02-20</th>
              </tr>
              <tr>
                <th>1</th>
                <th>제목제목제목제목제목</th>
                <th>글쓴이</th>
                <th>2020-02-20</th>
              </tr>
              <tr>
                <th>1</th>
                <th>제목제목제목제목제목</th>
                <th>글쓴이</th>
                <th>2020-02-20</th>
              </tr>
              <tr>
                <th>1</th>
                <th>제목제목제목제목제목</th>
                <th>글쓴이</th>
                <th>2020-02-20</th>
              </tr>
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