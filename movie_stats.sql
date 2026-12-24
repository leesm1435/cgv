-- 메인 슬라이드 stats(실관람평, 예매율, 누적관객수)용 임시 데이터
-- 실제 관람 기록이 아닌 무작위 샘플 값입니다.

CREATE TABLE IF NOT EXISTS movie_stats (
  movie_no INT NOT NULL PRIMARY KEY,      -- movie.no
  score    DECIMAL(3,1) NOT NULL,         -- 실관람평 (10점 만점)
  audience INT NOT NULL DEFAULT 0         -- 누적관객수
);

-- 모든 영화에 샘플 값 넣기 (이미 있는 영화는 그대로 둠)
INSERT INTO movie_stats (movie_no, score, audience)
SELECT
  no,
  ROUND(7.5 + RAND() * 2, 1),
  FLOOR(10000 + RAND() * 700000)
FROM movie
ON DUPLICATE KEY UPDATE movie_no = movie_no;

-- 확인용: 예매율 순위와 비율까지 계산 (MySQL 8 / MariaDB 10.2 이상)
SELECT
  m.no AS movie_no,
  m.movie_title,
  s.score,
  s.audience,
  RANK() OVER (ORDER BY s.audience DESC) AS booking_rank,
  ROUND(s.audience * 100 / SUM(s.audience) OVER (), 1) AS booking_rate
FROM movie m
JOIN movie_stats s ON s.movie_no = m.no
ORDER BY booking_rank;
