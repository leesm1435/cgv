
import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import '../../style/admin/AdminNotice.css';

function NoticeManage() {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  // 현재 페이지
  const [currentPage, setCurrentPage] = useState(1);

  // 한 페이지에 보여줄 게시글 수
  const itemPerPage = 15;

  // 검색어
  const [inputKeyword, setInputKeyword] = useState('');
  const [keyword, setKeyword] = useState('');

  // 검색 기능
  const handleSearch = () => {
    setKeyword(inputKeyword.trim());
    setCurrentPage(1);
  };

  // 엔터키 검색
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  // 공지사항 목록 불러오기
  const loadData = () => {
    axios
      .get('http://localhost:9070/notice')
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    loadData();
  }, []);

  // 공지사항 삭제
  const deleteData = (n_no) => {
    if (window.confirm('정말로 삭제하시겠습니까?')) {
      axios
        .delete(`http://localhost:9070/notice/${n_no}`)
        .then(() => {
          alert('공지사항이 삭제되었습니다.');
          loadData();
        })
        .catch((err) => console.log(err));
    }
  };

  // 검색 결과 필터링
  const filterData = data.filter((item) =>
    item.n_title.toLowerCase().includes(keyword.toLowerCase())
  );

  // 페이지네이션
  const indexOfLast = currentPage * itemPerPage;
  const indexOfFirst = indexOfLast - itemPerPage;

  const currentItems = filterData.slice(indexOfFirst, indexOfLast);

  const totalPage = Math.ceil(filterData.length / itemPerPage);

  const startPage = Math.max(1, currentPage - 2);
  const lastPage = Math.min(totalPage, startPage + 4);

  const pageNumbers = Array.from(
    { length: Math.max(0, lastPage - startPage + 1) },
    (_, i) => startPage + i
  );

  // 검색 또는 삭제 후 페이지 범위 확인
  useEffect(() => {
    setCurrentPage((prev) => Math.min(prev, Math.max(1, totalPage)));
  }, [totalPage]);

  return (
    <main>
      <section className='Admin_NoticePage_Wrap'>

        <h1>공지사항 관리 페이지</h1>

        {/* 검색 및 신규 공지 등록 */}
        <div className='table_top'>

          <div className='search_wrap'>
            <input
              type='search'
              placeholder='공지사항 제목 검색'
              value={inputKeyword}
              onChange={(e) => setInputKeyword(e.target.value)}
              onKeyDown={handleKeyDown}
            />

            <button
              className='notice_search_btn'
              onClick={handleSearch}
            >
              검색
            </button>
          </div>

          <button
            className='notice_create_btn'
            onClick={() => navigate('/admin/noticeManage/createnotice')}
          >
            신규 공지 등록
          </button>

        </div>

        {/* 공지사항 테이블 */}
        <table>
          <caption>공지사항 테이블</caption>

          <thead>
            <tr>
              <th>번호</th>
              <th>제목</th>
              <th>등록일</th>
              <th>관리</th>
            </tr>
          </thead>

          <tbody>
            {
              currentItems.length > 0 ? (
                currentItems.map((notice) => (
                  <tr key={notice.n_no}>
                    <td>{notice.n_no}</td>
                    <td>{notice.n_title}</td>
                    <td>{notice.n_date.substring(0, 10)}</td>
                    <td>
                      <button
                        className='btn notice_update_btn'
                        onClick={() => navigate(`/admin/noticeManage/${notice.n_no}`)}
                      >
                        수정
                      </button>

                      &nbsp;

                      <button
                        className='btn notice_delete_btn'
                        onClick={() => deleteData(notice.n_no)}
                      >
                        삭제
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan='4' className='no_data'>
                    검색 결과가 없습니다.
                  </td>
                </tr>
              )
            }
          </tbody>
        </table>

        {/* 페이지네이션 */}
        <div className='pagination'>

          {/* 이전 버튼 */}
          {currentPage > 1 && (
            <button
              className='page_move_btn'
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              이전
            </button>
          )}

          {/* 페이지 번호 */}
          {
            pageNumbers.map((num) => (
              <button
                key={num}
                className={currentPage === num ? 'active' : ''}
                onClick={() => setCurrentPage(num)}
              >
                {num}
              </button>
            ))
          }

          {/* 다음 버튼 */}
          {currentPage < totalPage && (
            <button
              className='page_move_btn'
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              다음
            </button>
          )}

        </div>

      </section>
    </main>
  );
}

export default NoticeManage;
