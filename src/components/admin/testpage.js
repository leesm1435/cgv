import { useState } from "react";

const PAGE_SIZE = 10; // 한 페이지에 보여줄 개수

export default function TheaterAdmin({ theaters = [] }) {
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(theaters.length / PAGE_SIZE));


  const currentPage = Math.min(page, totalPages); // 삭제로 페이지가 줄어드는 경우 대비

  
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageItems = theaters.slice(start, start + PAGE_SIZE);

  return (
    <>
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>지역</th>
            <th>극장명</th>
            <th>주소</th>
            <th>번호</th>
            <th>위도</th>
            <th>경도</th>
            <th>수정,삭제</th>
          </tr>
        </thead>
        <tbody>
          {pageItems.map((item, index) => (
            <tr key={item.id}>
              <td>{start + index + 1}</td>
              <td>{item.region}</td>
              <td>{item.name}</td>
              <td>{item.address}</td>
              <td>{item.phone}</td>
              <td>{item.lat}</td>
              <td>{item.lng}</td>
              <td>
                <button type="button">수정</button>
                <button type="button">삭제</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div>
        <button
          type="button"
          onClick={() => setPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          이전
        </button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
          <button
            type="button"
            key={n}
            onClick={() => setPage(n)}
            disabled={n === currentPage}
          >
            {n}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setPage(currentPage + 1)}
          disabled={currentPage === totalPages}
        >
          다음
        </button>
      </div>
    </>
  );
}