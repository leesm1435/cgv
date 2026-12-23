
const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const SECRET_KEY = 'test';

const app = express();
const port = 9070;

app.use(cors());
app.use(express.json());

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'cgv'
});

connection.connect((err) => {
  if (err) {
    console.log('MYSQL 연결 실패 : ', err);
    return;
  }
  console.log('MYSQL DB 연결 성공');
});

app.listen(port, () => {
  console.log('Listening...');
});

app.get('/', (req, res) => {
  res.json('Excused from backend');
});


// ==================================================
// 공지사항
// ==================================================

// 공지사항 불러오기
app.get('/notice', (req, res) => {
  connection.query(
    'SELECT * FROM notice ORDER BY n_no DESC',
    (err, result) => {
      if (err) {
        console.log('쿼리문 오류 : ', err);
        return res.status(500).json({ err: 'DB 쿼리 오류' });
      }
      res.json(result);
    }
  );
});

// 공지사항 등록
app.post('/notice', (req, res) => {
  const { n_title, n_content } = req.body;

  if (!n_title || !n_content) {
    return res.status(400).json({
      error: '필수 입력 항목이 누락되었습니다. 다시 확인하세요.'
    });
  }

  connection.query(
    'INSERT INTO notice (n_title, n_content) VALUES (?, ?)',
    [n_title, n_content],
    (err, results) => {
      if (err) {
        console.log('쿼리문 오류 : ', err);
        return res.status(500).json({ err: 'DB 쿼리 오류' });
      }

      res.json({
        success: true,
        insertId: results.insertId
      });
    }
  );
});

// 공지사항 삭제
app.delete('/notice/:n_no', (req, res) => {
  const n_no = req.params.n_no;

  connection.query(
    'DELETE FROM notice WHERE n_no = ?',
    [n_no],
    (err, result) => {
      if (err) {
        console.log('삭제 오류 : ', err);
        return res.status(500).json({
          err: '공지사항 삭제 실패'
        });
      }

      res.json({ success: true });
    }
  );
});

// 공지사항 수정
app.put('/notice/:n_no', (req, res) => {
  const n_no = req.params.n_no;
  const { n_title, n_content } = req.body;

  connection.query(
    'UPDATE notice SET n_title = ?, n_content = ? WHERE n_no = ?',
    [n_title, n_content, n_no],
    (err) => {
      if (err) {
        console.log('수정 실패 : ', err);
        return res.status(500).json({
          error: '공지사항 수정 실패'
        });
      }

      res.json({ success: true });
    }
  );
});

// 공지사항 상세 조회 및 조회수 증가
app.get('/notice/:n_no', (req, res) => {
  const n_no = req.params.n_no;

  connection.query(
    'UPDATE notice SET n_hit = n_hit + 1 WHERE n_no = ?',
    [n_no],
    (err, results) => {
      if (err) {
        console.log('조회수 증가 오류 : ', err);
        return res.status(500).json({
          err: '조회수 증가 오류'
        });
      }

      if (results.affectedRows === 0) {
        return res.status(404).json({
          err: '공지사항을 찾을 수 없습니다.'
        });
      }

      connection.query(
        'SELECT * FROM notice WHERE n_no = ?',
        [n_no],
        (err, data) => {
          if (err) {
            console.log('공지사항 상세 조회 오류 : ', err);
            return res.status(500).json({
              err: '공지사항 상세 조회 오류'
            });
          }

          res.json(data[0]);
        }
      );
    }
  );
});


// ==================================================
// 매점
// ==================================================

app.get('/store', (req, res) => {
  connection.query('SELECT * FROM store', (err, result) => {
    if (err) {
      console.log('쿼리문 오류 : ', err);
      return res.status(500).json({
        err: 'DB 쿼리 오류'
      });
    }

    res.json(result);
  });
});


// ==================================================
// 관리자
// ==================================================

// 관리자 로그인
app.post('/adminlogin', (req, res) => {
  const { id, password } = req.body;

  connection.query(
    'SELECT * FROM admin WHERE id = ?',
    [id],
    async (err, result) => {
      if (err) {
        return res.status(500).json({
          error: '서버 오류'
        });
      }

      if (result.length === 0) {
        return res.status(401).json({
          error: '사원번호 또는 비밀번호가 틀렸습니다.'
        });
      }

      const admin = result[0];
      const isMatch = await bcrypt.compare(
        password,
        admin.password
      );

      if (!isMatch) {
        return res.status(401).json({
          error: '사원번호 또는 비밀번호가 틀립니다.'
        });
      }

      const token = jwt.sign(
        { no: admin.no, id: id },
        SECRET_KEY,
        { expiresIn: '1h' }
      );

      res.json({
        token,
        name: admin.name
      });
    }
  );
});

// 관리자 회원가입
app.post('/adminrequest', async (req, res) => {
  const { id, name, password } = req.body;

  const hash = await bcrypt.hash(password, 10);

  connection.query(
    'INSERT INTO admin (id, name, password) VALUES (?, ?, ?)',
    [id, name, hash],
    (err) => {
      if (err) {
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(400).json({
            error: '이미 인증된 사원번호 입니다.'
          });
        }

        return res.status(500).json({
          error: '요청 실패'
        });
      }

      res.json({ success: true });
    }
  );
});


// ==================================================
// 예매 페이지 추가 API
// ==================================================

// 1. 영화 목록 조회
app.get('/movies', (req, res) => {
  const sql = `
    SELECT
      no,
      movie_title,
      movie_poster,
      movie_status,
      movie_rating,
      movie_runtime,
      movie_release
    FROM movie
    ORDER BY no
  `;

  connection.query(sql, (err, result) => {
    if (err) {
      console.log('영화 목록 조회 오류 : ', err);
      return res.status(500).json({
        message: '영화 목록 조회 실패'
      });
    }

    res.json(result);
  });
});

// 2. 지역 목록 조회
app.get('/regions', (req, res) => {
  const sql = `
    SELECT
      region_no,
      region_name
    FROM region
    ORDER BY region_no
  `;

  connection.query(sql, (err, result) => {
    if (err) {
      console.log('지역 목록 조회 오류 : ', err);
      return res.status(500).json({
        message: '지역 목록 조회 실패'
      });
    }

    res.json(result);
  });
});

// 3. 선택한 지역의 극장 목록 조회
app.get('/theaters/:region_no', (req, res) => {
  const { region_no } = req.params;

  const sql = `
    SELECT
      theater_no,
      region_no,
      theater_name
    FROM theater
    WHERE region_no = ?
    ORDER BY theater_no
  `;

  connection.query(sql, [region_no], (err, result) => {
    if (err) {
      console.log('극장 목록 조회 오류 : ', err);
      return res.status(500).json({
        message: '극장 목록 조회 실패'
      });
    }

    res.json(result);
  });
});

// 4. 선택한 극장의 상영관 목록 조회
app.get('/auditoriums/:theater_no', (req, res) => {
  const { theater_no } = req.params;

  const sql = `
    SELECT
      auditorium_no,
      theater_no,
      auditorium_name,
      auditorium_type
    FROM auditorium
    WHERE theater_no = ?
    ORDER BY auditorium_no
  `;

  connection.query(sql, [theater_no], (err, result) => {
    if (err) {
      console.log('상영관 목록 조회 오류 : ', err);
      return res.status(500).json({
        message: '상영관 목록 조회 실패'
      });
    }

    res.json(result);
  });
});

// 5. 선택한 영화와 상영관의 상영 일정 조회
app.get('/screenings', (req, res) => {
  const { movie_no, auditorium_no } = req.query;

  if (!movie_no || !auditorium_no) {
    return res.status(400).json({
      message: '영화와 상영관을 선택해주세요.'
    });
  }

  const sql = `
    SELECT
      screening_no,
      auditorium_no,
      movie_no,
      DATE_FORMAT(screening_date, '%Y-%m-%d') AS screening_date,
      TIME_FORMAT(screening_time, '%H:%i:%s') AS screening_time
    FROM screening
    WHERE movie_no = ?
      AND auditorium_no = ?
    ORDER BY screening_date, screening_time
  `;

  connection.query(
    sql,
    [movie_no, auditorium_no],
    (err, result) => {
      if (err) {
        console.log('상영 일정 조회 오류 : ', err);
        return res.status(500).json({
          message: '상영 일정 조회 실패'
        });
      }

      res.json(result);
    }
  );
});

// 6. 예매 정보 저장
app.post('/bookings', (req, res) => {
  const {
    screening_no,
    booking_date,
    people_count,
    seat_no,
    user_id
  } = req.body;

  // 필수값 검사
  if (
    !screening_no ||
    !booking_date ||
    !people_count ||
    !seat_no ||
    !user_id
  ) {
    return res.status(400).json({
      message: '예매에 필요한 정보가 누락되었습니다.'
    });
  }

  // 선택한 좌석 문자열을 배열로 변환
  const selectedSeats = String(seat_no)
    .split(',')
    .map((seat) => seat.trim())
    .filter(Boolean);

  // 좌석 중복 및 형식 검사
  const uniqueSeats = [...new Set(selectedSeats)];

  if (
    uniqueSeats.length !== selectedSeats.length ||
    uniqueSeats.length !== Number(people_count) ||
    uniqueSeats.some((seat) => !/^[A-H][1-9]$/.test(seat))
  ) {
    return res.status(400).json({
      message: '선택한 좌석 정보를 확인해주세요.'
    });
  }

  // 해당 상영 일정이 존재하는지 확인
  const screeningSql = `
    SELECT screening_no, screening_date
    FROM screening
    WHERE screening_no = ?
      AND screening_date = ?
  `;

  connection.query(
    screeningSql,
    [screening_no, booking_date],
    (err, screeningResult) => {
      if (err) {
        console.log('상영 일정 확인 오류 : ', err);
        return res.status(500).json({
          message: '상영 일정 확인 실패'
        });
      }

      if (screeningResult.length === 0) {
        return res.status(404).json({
          message: '해당 상영 일정을 찾을 수 없습니다.'
        });
      }

      // 이미 예매된 좌석 확인
      const bookingSql = `
        SELECT seat_no
        FROM booking
        WHERE screening_no = ?
      `;

      connection.query(
        bookingSql,
        [screening_no],
        (err, bookingResult) => {
          if (err) {
            console.log('기존 예매 조회 오류 : ', err);
            return res.status(500).json({
              message: '기존 예매 조회 실패'
            });
          }

          // 기존 예매 좌석들을 하나의 배열로 변환
          const reservedSeats = bookingResult.flatMap((item) =>
            String(item.seat_no)
              .split(',')
              .map((seat) => seat.trim())
          );

          // 이미 예약된 좌석인지 확인
          const duplicatedSeats = uniqueSeats.filter((seat) =>
            reservedSeats.includes(seat)
          );

          if (duplicatedSeats.length > 0) {
            return res.status(409).json({
              message: `이미 예약된 좌석입니다: ${duplicatedSeats.join(', ')}`
            });
          }

          // 예매 정보 저장
          const insertSql = `
            INSERT INTO booking (
              screening_no,
              booking_date,
              people_count,
              seat_no,
              user_id
            )
            VALUES (?, ?, ?, ?, ?)
          `;

          connection.query(
            insertSql,
            [
              screening_no,
              booking_date,
              people_count,
              uniqueSeats.join(','),
              user_id
            ],
            (err, result) => {
              if (err) {
                console.log('예매 저장 오류 : ', err);
                return res.status(500).json({
                  message: '예매 정보 저장 실패'
                });
              }

              res.status(201).json({
                success: true,
                message: '예매가 완료되었습니다.',
                booking_no: result.insertId,
                screening_no,
                seat_no: uniqueSeats.join(',')
              });
            }
          );
        }
      );
    }
  );
});


// ==================================================
// 관리자 영화 관리
// ==================================================

// 관리자 페이지 영화 목록 불러오기
app.get('/movie', (req, res) => {
  connection.query(
    'SELECT * FROM movie',
    (err, result) => {
      if (err) {
        console.log('쿼리문 오류 : ', err);
        return res.status(500).json({
          err: 'DB 쿼리 오류'
        });
      }

      res.json(result);
    }
  );
});

// 지역 및 극장 목록 조회
app.get('/theater', (req, res) => {
  const regionSql = `
    SELECT region_no, region_name
    FROM region
    ORDER BY region_no
  `;

  const theaterSql = `
    SELECT theater_no, region_no, theater_name
    FROM theater
    ORDER BY region_no, theater_no
  `;

  connection.query(regionSql, (err, regions) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        message: '지역 조회 실패'
      });
    }

    connection.query(theaterSql, (err, theaters) => {
      if (err) {
        console.log(err);
        return res.status(500).json({
          message: '극장 조회 실패'
        });
      }

      res.json({
        regions,
        theaters
      });
    });
  });
});

// 선택한 극장의 상영관 목록 조회
app.get('/theater/:theater_no/auditorium', (req, res) => {
  const { theater_no } = req.params;

  const sql = `
    SELECT
      auditorium_no,
      theater_no,
      auditorium_name,
      auditorium_type
    FROM auditorium
    WHERE theater_no = ?
    ORDER BY auditorium_no
  `;

  connection.query(sql, [theater_no], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        message: '상영관 조회 실패'
      });
    }

    res.json(result);
  });
});


// ==================================================
// 영화 등록 및 상영 일정 등록
// ==================================================

app.post('/movie', (req, res) => {
  const {
    title,
    plot,
    releaseDate,
    rating,
    posterName,
    selectedAuditoriums,
    selectedDates,
    selectedTimes
  } = req.body;

  if (
    !title ||
    !posterName ||
    !Array.isArray(selectedAuditoriums) ||
    !Array.isArray(selectedDates) ||
    !Array.isArray(selectedTimes) ||
    selectedAuditoriums.length === 0 ||
    selectedDates.length === 0 ||
    selectedTimes.length === 0
  ) {
    return res.status(400).json({
      message: '필수 입력값을 확인해주세요.'
    });
  }

  const movieSql = `
    INSERT INTO movie (
      movie_title,
      movie_poster,
      movie_synopsis,
      movie_rating,
      movie_release
    )
    VALUES (?, ?, ?, ?, ?)
  `;

  connection.beginTransaction((err) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        message: '트랜잭션 시작 실패'
      });
    }

    connection.query(
      movieSql,
      [
        title,
        posterName,
        plot || null,
        rating || null,
        releaseDate || null
      ],
      (err, movieResult) => {
        if (err) {
          return connection.rollback(() => {
            console.log(err);
            res.status(500).json({
              message: '영화 등록 실패'
            });
          });
        }

        const movieNo = movieResult.insertId;

        const auditoriumSql = `
          SELECT auditorium_no
          FROM auditorium
          WHERE auditorium_no IN (?)
        `;

        connection.query(
          auditoriumSql,
          [selectedAuditoriums],
          (err, auditoriumResult) => {
            if (err) {
              return connection.rollback(() => {
                console.log(err);
                res.status(500).json({
                  message: '상영관 확인 실패'
                });
              });
            }

            if (
              auditoriumResult.length !== selectedAuditoriums.length
            ) {
              return connection.rollback(() => {
                res.status(400).json({
                  message: '잘못된 상영관이 선택되었습니다.'
                });
              });
            }

            const screeningValues = [];

            selectedAuditoriums.forEach((auditoriumNo) => {
              selectedDates.forEach((date) => {
                selectedTimes.forEach((time) => {
                  screeningValues.push([
                    auditoriumNo,
                    movieNo,
                    time,
                    date
                  ]);
                });
              });
            });

            const screeningSql = `
              INSERT INTO screening (
                auditorium_no,
                movie_no,
                screening_time,
                screening_date
              )
              VALUES ?
            `;

            connection.query(
              screeningSql,
              [screeningValues],
              (err, screeningResult) => {
                if (err) {
                  return connection.rollback(() => {
                    console.log(err);
                    res.status(500).json({
                      message: '상영 일정 등록 실패'
                    });
                  });
                }

                connection.commit((err) => {
                  if (err) {
                    return connection.rollback(() => {
                      console.log(err);
                      res.status(500).json({
                        message: '등록 내용 저장 실패'
                      });
                    });
                  }

                  res.status(201).json({
                    message: '영화 등록 성공',
                    movieNo,
                    screeningCount: screeningResult.affectedRows
                  });
                });
              }
            );
          }
        );
      }
    );
  });
});


// ==================================================
// 영화 상세 정보 조회 (수정 페이지)
// ==================================================

app.get('/movie/:no', (req, res) => {
  const { no } = req.params;

  const movieSql = `
    SELECT *
    FROM movie
    WHERE no = ?
  `;

  connection.query(movieSql, [no], (err, movieResult) => {
    if (err) {
      console.log('영화 조회 오류:', err);
      return res.status(500).json({
        message: '영화 조회 실패'
      });
    }

    if (movieResult.length === 0) {
      return res.status(404).json({
        message: '해당 영화를 찾을 수 없습니다.'
      });
    }

    const movie = movieResult[0];

    const screeningSql = `
      SELECT DISTINCT
        s.auditorium_no,
        a.theater_no,
        DATE_FORMAT(s.screening_date, '%Y-%m-%d') AS screening_date,
        TIME_FORMAT(s.screening_time, '%H:%i') AS screening_time
      FROM screening s
      JOIN auditorium a
        ON s.auditorium_no = a.auditorium_no
      WHERE s.movie_no = ?
      ORDER BY s.screening_date, s.screening_time
    `;

    connection.query(
      screeningSql,
      [no],
      (err, screeningResult) => {
        if (err) {
          console.log('상영 일정 조회 오류:', err);
          return res.status(500).json({
            message: '상영 일정 조회 실패'
          });
        }

        const selectedTheaters = [
          ...new Set(
            screeningResult.map(item => Number(item.theater_no))
          )
        ];

        const selectedAuditoriums = [
          ...new Set(
            screeningResult.map(item => Number(item.auditorium_no))
          )
        ];

        const selectedDates = [
          ...new Set(
            screeningResult.map(item => item.screening_date)
          )
        ];

        const selectedTimes = [
          ...new Set(
            screeningResult.map(item => item.screening_time)
          )
        ];

        res.json({
          movie: {
            ...movie,
            selectedTheaters,
            selectedAuditoriums,
            selectedDates,
            selectedTimes
          }
        });
      }
    );
  });
});


// ==================================================
// 영화 수정 및 상영 일정 수정
// ==================================================

app.put('/movie/:no', (req, res) => {
  const { no } = req.params;

  const {
    title,
    plot,
    releaseDate,
    rating,
    posterName,
    selectedAuditoriums,
    selectedDates,
    selectedTimes
  } = req.body;

  if (
    !title ||
    !posterName ||
    !Array.isArray(selectedAuditoriums) ||
    !Array.isArray(selectedDates) ||
    !Array.isArray(selectedTimes) ||
    selectedAuditoriums.length === 0 ||
    selectedDates.length === 0 ||
    selectedTimes.length === 0
  ) {
    return res.status(400).json({
      message: '필수 입력값을 확인해주세요.'
    });
  }

  const movieSql = `
    UPDATE movie
    SET
      movie_title = ?,
      movie_poster = ?,
      movie_synopsis = ?,
      movie_rating = ?,
      movie_release = ?
    WHERE no = ?
  `;

  connection.beginTransaction((err) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        message: '수정 작업 시작 실패'
      });
    }

    connection.query(
      movieSql,
      [
        title,
        posterName,
        plot || null,
        rating || null,
        releaseDate || null,
        no
      ],
      (err, result) => {
        if (err) {
          return connection.rollback(() => {
            console.log(err);
            res.status(500).json({
              message: '영화 정보 수정 실패'
            });
          });
        }

        if (result.affectedRows === 0) {
          return connection.rollback(() => {
            res.status(404).json({
              message: '수정할 영화를 찾을 수 없습니다.'
            });
          });
        }

        const auditoriumSql = `
          SELECT auditorium_no
          FROM auditorium
          WHERE auditorium_no IN (?)
        `;

        connection.query(
          auditoriumSql,
          [selectedAuditoriums],
          (err, auditoriumResult) => {
            if (err) {
              return connection.rollback(() => {
                console.log(err);
                res.status(500).json({
                  message: '상영관 확인 실패'
                });
              });
            }

            const uniqueAuditoriums = [
              ...new Set(selectedAuditoriums.map(Number))
            ];

            if (
              auditoriumResult.length !== uniqueAuditoriums.length
            ) {
              return connection.rollback(() => {
                res.status(400).json({
                  message: '잘못된 상영관이 선택되었습니다.'
                });
              });
            }

            connection.query(
              'DELETE FROM screening WHERE movie_no = ?',
              [no],
              (err) => {
                if (err) {
                  return connection.rollback(() => {
                    console.log(err);
                    res.status(500).json({
                      message: '기존 상영 일정 삭제 실패'
                    });
                  });
                }

                const screeningValues = [];

                uniqueAuditoriums.forEach((auditoriumNo) => {
                  selectedDates.forEach((date) => {
                    selectedTimes.forEach((time) => {
                      screeningValues.push([
                        auditoriumNo,
                        no,
                        time,
                        date
                      ]);
                    });
                  });
                });

                const screeningSql = `
                  INSERT INTO screening (
                    auditorium_no,
                    movie_no,
                    screening_time,
                    screening_date
                  )
                  VALUES ?
                `;

                connection.query(
                  screeningSql,
                  [screeningValues],
                  (err, screeningResult) => {
                    if (err) {
                      return connection.rollback(() => {
                        console.log(err);
                        res.status(500).json({
                          message: '새 상영 일정 등록 실패'
                        });
                      });
                    }

                    connection.commit((err) => {
                      if (err) {
                        return connection.rollback(() => {
                          console.log(err);
                          res.status(500).json({
                            message: '수정 내용 저장 실패'
                          });
                        });
                      }

                      res.json({
                        success: true,
                        message: '영화 수정 성공',
                        movieNo: no,
                        screeningCount: screeningResult.affectedRows
                      });
                    });
                  }
                );
              }
            );
          }
        );
      }
    );
  });
});

  app.get('/theater',(req, res)=>{
    connection.query('select * from theater', (err, results)=>{

      
      if(err){
        console.error('쿼리문 오류')
        res.status(500).json({error: 'DB쿼리 오류'})
        return
      }
      res.json(results)
    })
  })
  app.get('/movie',(req, res)=>{
    connection.query('select * from movie', (err, results)=>{

      
      if(err){
        console.error('쿼리문 오류')
        res.status(500).json({error: 'DB쿼리 오류'})
        return
      }
      res.json(results)
    })
  })
//   app.get('/screen/:id', async (req, res) => {
//   try {
//     const [result] = await db.execute(
//       'SELECT col_count AS cols, row_count AS `rows` FROM screen WHERE id = ?',
//       [req.params.id]
//     );

//     if (result.length === 0) {
//       return res.sendStatus(404);
//     }

//     res.json(result[0]);
//   } catch (err) {
//     console.error(err);
//     res.sendStatus(500);
//   }
// });
  // app.get('/notice',(req, res)=>{
  //   connection.query('select * from notice', (err, results)=>{

      
  //     if(err){
  //       console.error('쿼리문 오류')
  //       res.status(500).json({error: 'DB쿼리 오류'})
  //       return
  //     }
  //     res.json(results)
  //   })
  // })

  // app.get('/',(req, res)=>{
  //   // 특정경로로 요청된 정보를 처리
  //   res.json('Excused from backend')
  // })

  // post 입력하기 insert into ~
  app.post('/theater', (req, res)=>{
    const {region_no, theater_name, theater_address, theater_tel} = req.body
    if(!region_no||!theater_name||!theater_address||!theater_tel){
      return res.status(400).json({error : '필수 입력사항이 입력안됬습니다.'})
    }
    connection.query('insert into theater (region_no, theater_name, theater_address, theater_tel) values (?, ?, ?, ?)', [region_no, theater_name, theater_address, theater_tel], (err)=>{
      if(err){
        console.log(err)
        return res.status(500).json({error : '등록이 완료되지 못했습니다'})
      }
      res.json({success:true})
    })
  })

  // put 수정하기 update ~
  app.put('/theater/:id', (req, res)=>{
    const {region_no, theater_name, theater_address, theater_tel} = req.body
    if(!region_no||!theater_name||!theater_address||!theater_tel){
      return res.status(400).json({error : '필수 입력사항이 입력안됬습니다.'})
    }
    connection.query('update theater set region_no=?, theater_name=?, theater_address=?, theater_tel=? where theater_no=?', [region_no, theater_name, theater_address, theater_tel, req.params.id], (err)=>{
      if(err){
        console.log(err)
        return res.status(500).json({error : '수정이 완료되지 못했습니다'})
      }
      res.json({success:true})
    })
  })

  // delete 삭제하기 delete from ~
  app.delete('/theater/:id', (req, res)=>{
    const delTheaters = req.params.id
    connection.query('delete from theater where theater_no=?', [delTheaters], (err, result)=>{
      if(err){
        console.log('theater 테이블에서 데이터 삭제 실패')
        res.status(500).json({error : '삭제가 안되었습니다'})
        return
      }
      res.json({success : '삭제가 완료되었습니다.'})
    })
  })
  
  // 회원가입
  app.post('/register', async (req, res)=>{
    const {user_id, username, password, email, phone, user_bd} = req.body
    const hash = await bcrypt.hash(password, 10)

    connection.query('insert into user (user_id, username, password, email, phone, user_bd) values (?, ?, ?, ?, ?, ?)', 
      [user_id, username, hash, email, phone, user_bd], 
      (err)=>{
      if(err){
        if(err.code=='ER_DUP_ENTRY'){
          console.log(err)
          return res.status(400).json({error : '이미 존재하는 아이디입니다.'})
        }
        console.log(err)
        return res.status(500).json({error : '회원가입 실패했습니다.'})
      }
      res.json({success:true})
    }
  )
  })

  app.post('/login', (req, res)=>{
    const {user_id, password} = req.body
    connection.query('select * from user where user_id=?', [user_id], 
      async(err, result)=>{
        if(err||result.length===0){
          return res.status(401).json({error : '아이디또는 비밀번호가 틀렸습니다'})
        }
        const user = result[0]
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
          return res.status(400).json({error:'로그인에 실패 하였습니다.'})
        }
        const token = jwt.sign({ user_id: user.user_id }, SECRET_KEY, { expiresIn: '1h' })
        res.json({ token })
        // res.json(token)
    })
  })