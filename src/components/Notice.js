import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../style/Notice.css';
import axios from 'axios';

function Notice() {
  const [data, setData] = useState([]);

  // 페이지네이션
  const [currentPage, setCurrentPage] = useState(1);
  const itemPerPage = 15;

  // 검색
  const [inputKeyword, setInputKeyword] = useState('');
  const [keyword, setKeyword] = useState('');

  // 검색 버튼
  const handleSearch = () => {
    setKeyword(inputKeyword);
    setCurrentPage(1);
  };

  // Enter 키 검색
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  // 공지사항 데이터 불러오기
  const loadData = () => {
    axios
      .get('http://localhost:9070/notice')
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => console.log(err));
  };

  // 처음 한 번 데이터 불러오기
  useEffect(() => {
    loadData();
  }, []);

  // 제목 검색
  const filterData = data.filter((item) =>
    String(item.n_title || '').toLowerCase().includes(keyword.toLowerCase())
  );

  // 페이지네이션 계산
  const indexOfLast = currentPage * itemPerPage;
  const indexOfFirst = indexOfLast - itemPerPage;
  const currentItems = filterData.slice(indexOfFirst, indexOfLast);

  const totalPage = Math.ceil(filterData.length / itemPerPage);

  // 현재 페이지에 따라 페이지 번호 5개 표시
  const startPage = Math.max(1, Math.min(currentPage - 2, totalPage - 4));
  const lastPage = Math.min(totalPage, startPage + 4);

  const pageNumbers = Array.from(
    { length: Math.max(0, lastPage - startPage + 1) },
    (_, i) => startPage + i
  );

  // 검색 결과가 줄어들면 마지막 페이지를 넘지 않도록 조정
  useEffect(() => {
    setCurrentPage((prev) => Math.min(prev, Math.max(1, totalPage)));
  }, [totalPage]);

  return (
    <div>
      <main>
        <div className="noticeWrap">

          <h2>공지사항</h2>

          {/* 검색 영역 */}
          <div className="noticeSearch">
            <input
              type="search"
              placeholder="공지사항 제목 검색"
              value={inputKeyword}
              onChange={(e) => setInputKeyword(e.target.value)}
              onKeyDown={handleKeyDown}
            />

            <button onClick={handleSearch}>
              검색
            </button>
          </div>

          {/* 공지사항 테이블 */}
          <table className="noticeTable">
            <thead className="noticeTableHead">
              <tr>
                <th>번호</th>
                <th>제목</th>
                <th>날짜</th>
              </tr>
            </thead>

            <tbody>
              {
                currentItems.map((notice) => (
                  <tr key={notice.n_no}>
                    <td>{notice.n_no}</td>

                    <td>
                      <Link to={`/notice/${notice.n_no}`}>
                        {notice.n_title}
                      </Link>
                    </td>

                    <td>
                      {notice.n_date
                        ? String(notice.n_date).substring(0, 10)
                        : ''}
                    </td>
                  </tr>
                ))
              }
            </tbody>
          </table>

          {/* 페이지네이션 */}
          <div className="pagination">

            <button
              className="page_move_btn"
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
            >
              이전
            </button>

            {pageNumbers.map((num) => (
              <button
                key={num}
                className={currentPage === num ? 'active' : ''}
                onClick={() => setCurrentPage(num)}
              >
                {num}
              </button>
            ))}

            <button
              className="page_move_btn"
              onClick={() => setCurrentPage(currentPage + 1)}
              disabled={currentPage === totalPage || totalPage === 0}
            >
              다음
            </button>

          </div>

        </div>
      </main>
    </div>
  );
}

export default Notice;