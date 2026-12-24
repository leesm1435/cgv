const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app = express();
const port = 9070;
const SECRET_KEY = 'test';

// ==================================================
// 기본 설정
// ==================================================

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

// ==================================================
// 메인
// ==================================================

app.get('/', (req, res) => {
  res.json('Excused from backend');
});

// ==================================================
// 공지사항
// ==================================================

// 공지사항 목록
app.get('/notice', (req, res) => {
  connection.query(
    'SELECT * FROM notice ORDER BY n_no DESC',
    (err, result) => {
      if (err) {
        console.log('공지사항 조회 오류 : ', err);
        return res.status(500).json({
          err: 'DB 쿼리 오류'
        });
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
        console.log('공지사항 등록 오류 : ', err);
        return res.status(500).json({
          err: 'DB 쿼리 오류'
        });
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
  const { n_no } = req.params;

  connection.query(
    'DELETE FROM notice WHERE n_no = ?',
    [n_no],
    (err, result) => {
      if (err) {
        console.log('공지사항 삭제 오류 : ', err);
        return res.status(500).json({
          err: '공지사항 삭제 실패'
        });
      }

      res.json({
        success: true
      });
    }
  );
});

// 공지사항 수정
app.put('/notice/:n_no', (req, res) => {
  const { n_no } = req.params;
  const { n_title, n_content } = req.body;

  connection.query(
    'UPDATE notice SET n_title = ?, n_content = ? WHERE n_no = ?',
    [n_title, n_content, n_no],
    (err) => {
      if (err) {
        console.log('공지사항 수정 오류 : ', err);
        return res.status(500).json({
          error: '공지사항 수정 실패'
        });
      }

      res.json({
        success: true
      });
    }
  );
});

// 공지사항 상세 조회 및 조회수 증가
app.get('/notice/:n_no', (req, res) => {
  const { n_no } = req.params;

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
  connection.query(
    'SELECT * FROM store',
    (err, result) => {
      if (err) {
        console.log('매점 조회 오류 : ', err);
        return res.status(500).json({
          err: 'DB 쿼리 오류'
        });
      }

      res.json(result);
    }
  );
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
        console.log('관리자 로그인 오류 : ', err);
        return res.status(500).json({
          error: '서버 오류'
        });
      }

      if (result.length === 0) {
        return res.status(401).json({
          error: '사원번호 또는 비밀번호가 틀렸습니다.'
        });
      }

      try {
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
          {
            no: admin.no,
            id: admin.id
          },
          SECRET_KEY,
          {
            expiresIn: '1h'
          }
        );

        res.json({
          token,
          name: admin.name
        });
      } catch (error) {
        console.log('관리자 비밀번호 확인 오류 : ', error);
        res.status(500).json({
          error: '로그인 처리 중 오류가 발생했습니다.'
        });
      }
    }
  );
});

// 관리자 회원가입
app.post('/adminrequest', async (req, res) => {
  const { id, name, password } = req.body;

  if (!id || !name || !password) {
    return res.status(400).json({
      error: '필수 입력값을 확인해주세요.'
    });
  }

  try {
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

          console.log('관리자 회원가입 오류 : ', err);
          return res.status(500).json({
            error: '요청 실패'
          });
        }

        res.json({
          success: true
        });
      }
    );
  } catch (error) {
    console.log('관리자 비밀번호 암호화 오류 : ', error);
    res.status(500).json({
      error: '회원가입 처리 실패'
    });
  }
});

// ==================================================
// 회원가입 및 로그인
// ==================================================

// 회원가입
app.post('/register', async (req, res) => {
  const {
    user_id,
    username,
    password,
    email,
    phone,
    user_bd
  } = req.body;

  if (
    !user_id ||
    !username ||
    !password ||
    !email ||
    !phone ||
    !user_bd
  ) {
    return res.status(400).json({
      error: '필수 입력값을 확인해주세요.'
    });
  }

  try {
    const hash = await bcrypt.hash(password, 10);

    connection.query(
      `INSERT INTO user
      (user_id, username, password, email, phone, user_bd)
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        user_id,
        username,
        hash,
        email,
        phone,
        user_bd
      ],
      (err) => {
        if (err) {
          if (err.code === 'ER_DUP_ENTRY') {
            return res.status(400).json({
              error: '이미 존재하는 아이디입니다.'
            });
          }

          console.log('회원가입 오류 : ', err);
          return res.status(500).json({
            error: '회원가입 실패했습니다.'
          });
        }

        res.json({
          success: true
        });
      }
    );
  } catch (error) {
    console.log('회원가입 암호화 오류 : ', error);
    res.status(500).json({
      error: '회원가입 처리 실패'
    });
  }
});

// 로그인
app.post('/login', (req, res) => {
  const { user_id, password } = req.body;

  if (!user_id || !password) {
    return res.status(400).json({
      error: '아이디와 비밀번호를 입력해주세요.'
    });
  }

  connection.query(
    'SELECT * FROM user WHERE user_id = ?',
    [user_id],
    async (err, result) => {
      if (err) {
        console.log('로그인 DB 오류 : ', err);
        return res.status(500).json({
          error: '로그인 처리 중 오류가 발생했습니다.'
        });
      }

      if (result.length === 0) {
        return res.status(401).json({
          error: '아이디 또는 비밀번호가 틀렸습니다.'
        });
      }

      try {
        const user = result[0];

        const isMatch = await bcrypt.compare(
          password,
          user.password
        );

        if (!isMatch) {
          return res.status(401).json({
            error: '아이디 또는 비밀번호가 틀렸습니다.'
          });
        }

        const token = jwt.sign(
          {
            user_id: user.user_id
          },
          SECRET_KEY,
          {
            expiresIn: '1h'
          }
        );

        res.json({
          success: true,
          token,
          user_id: user.user_id
        });
      } catch (error) {
        console.log('로그인 처리 오류 : ', error);
        res.status(500).json({
          error: '로그인 처리 실패'
        });
      }
    }
  );
});

// ==================================================
// 예매 페이지 API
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

// 5. 영화와 상영관의 상영 일정 조회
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

// ==================================================
// 예매 등록
// ==================================================

app.post('/bookings', (req, res) => {
  const {
    screening_no,
    booking_date,
    people_count,
    seat_no,
    user_id
  } = req.body;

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

  const selectedSeats = String(seat_no)
    .split(',')
    .map((seat) => seat.trim())
    .filter(Boolean);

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

  // 상영 일정 확인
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

      // 기존 예매 좌석 확인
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

          const reservedSeats = bookingResult.flatMap((item) =>
            String(item.seat_no)
              .split(',')
              .map((seat) => seat.trim())
          );

          const duplicatedSeats = uniqueSeats.filter((seat) =>
            reservedSeats.includes(seat)
          );

          if (duplicatedSeats.length > 0) {
            return res.status(409).json({
              message: `이미 예약된 좌석입니다: ${duplicatedSeats.join(', ')}`
            });
          }

          // 예매 저장
          // ticket_no는 기존 DB 자동 생성 설정을 사용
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

              // 저장된 예매의 티켓번호 조회
              connection.query(
                `SELECT ticket_no
                 FROM booking
                 WHERE booking_no = ?`,
                [result.insertId],
                (ticketErr, ticketResult) => {
                  if (ticketErr) {
                    console.log('티켓번호 조회 오류 : ', ticketErr);
                    return res.status(500).json({
                      message: '예매는 저장되었지만 티켓번호 조회에 실패했습니다.'
                    });
                  }

                  res.status(201).json({
                    success: true,
                    message: '예매가 완료되었습니다.',
                    booking_no: result.insertId,
                    ticket_no: ticketResult[0]?.ticket_no,
                    screening_no,
                    seat_no: uniqueSeats.join(',')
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

// ==================================================
// 로그인한 회원의 예매 내역 조회
// ==================================================

app.get('/bookings/:user_id', (req, res) => {
  const { user_id } = req.params;

  const sql = `
    SELECT
      b.booking_no,
      b.ticket_no,
      b.people_count,
      b.seat_no,
      b.user_id,

      DATE_FORMAT(
        s.screening_date,
        '%Y-%m-%d'
      ) AS screening_date,

      TIME_FORMAT(
        s.screening_time,
        '%H:%i'
      ) AS screening_time,

      m.movie_title,
      m.movie_poster,

      t.theater_name,

      a.auditorium_name,
      a.auditorium_type

    FROM booking b

    JOIN screening s
      ON b.screening_no = s.screening_no

    JOIN movie m
      ON s.movie_no = m.no

    JOIN auditorium a
      ON s.auditorium_no = a.auditorium_no

    JOIN theater t
      ON a.theater_no = t.theater_no

    WHERE b.user_id = ?

    ORDER BY b.booking_no DESC
  `;

  connection.query(
    sql,
    [user_id],
    (err, result) => {
      if (err) {
        console.log('예매 내역 조회 오류 : ', err);
        return res.status(500).json({
          message: '예매 내역 조회 실패'
        });
      }

      res.json(result);
    }
  );
});

// ==================================================
// 메인 화면: 영화별 실관람평, 누적관객수 (movie_stats 테이블)
// /movie/:no 보다 위에 있어야 함
// ==================================================

app.get('/movie/stats', (req, res) => {
  const sql = `
    SELECT
      movie_no,
      score,
      audience
    FROM movie_stats
  `;

  connection.query(sql, (err, result) => {
    if (err) {
      console.log('영화 통계 조회 오류 : ', err);
      return res.status(500).json({
        message: '영화 통계 조회 실패'
      });
    }

    res.json(result);
  });
});

// ==================================================
// 관리자 영화 목록
// ==================================================

app.get('/movie', (req, res) => {
  connection.query(
    'SELECT * FROM movie',
    (err, result) => {
      if (err) {
        console.log('영화 목록 조회 오류 : ', err);
        return res.status(500).json({
          err: 'DB 쿼리 오류'
        });
      }

      res.json(result);
    }
  );
});

// ==================================================
// 지역 및 극장 목록
// ==================================================

app.get('/theater', (req, res) => {
  const regionSql = `
    SELECT region_no, region_name
    FROM region
    ORDER BY region_no
  `;

  const theaterSql = `
    SELECT
      theater_no,
      region_no,
      theater_name
    FROM theater
    ORDER BY region_no, theater_no
  `;

  connection.query(regionSql, (err, regions) => {
    if (err) {
      console.log('지역 조회 오류 : ', err);
      return res.status(500).json({
        message: '지역 조회 실패'
      });
    }

    connection.query(theaterSql, (err, theaters) => {
      if (err) {
        console.log('극장 조회 오류 : ', err);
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

// 선택한 극장의 상영관 목록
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
      console.log('상영관 조회 오류 : ', err);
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

  const uniqueAuditoriums = [
    ...new Set(selectedAuditoriums.map(Number))
  ];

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
            console.log('영화 등록 오류 : ', err);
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
          [uniqueAuditoriums],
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
              auditoriumResult.length !== uniqueAuditoriums.length
            ) {
              return connection.rollback(() => {
                res.status(400).json({
                  message: '잘못된 상영관이 선택되었습니다.'
                });
              });
            }

            const screeningValues = [];

            uniqueAuditoriums.forEach((auditoriumNo) => {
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
// 영화 상세 정보 조회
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
      console.log('영화 조회 오류 : ', err);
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
        DATE_FORMAT(
          s.screening_date,
          '%Y-%m-%d'
        ) AS screening_date,
        TIME_FORMAT(
          s.screening_time,
          '%H:%i'
        ) AS screening_time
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
          console.log('상영 일정 조회 오류 : ', err);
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

  const uniqueAuditoriums = [
    ...new Set(selectedAuditoriums.map(Number))
  ];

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
          [uniqueAuditoriums],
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

// ==================================================
// 극장 관리
// ==================================================

// 극장 등록
app.post('/theater', (req, res) => {
  const {
    region_no,
    theater_name,
    theater_address,
    theater_tel
  } = req.body;

  if (
    !region_no ||
    !theater_name ||
    !theater_address ||
    !theater_tel
  ) {
    return res.status(400).json({
      error: '필수 입력사항이 입력되지 않았습니다.'
    });
  }

  connection.query(
    `INSERT INTO theater
    (region_no, theater_name, theater_address, theater_tel)
    VALUES (?, ?, ?, ?)`,
    [
      region_no,
      theater_name,
      theater_address,
      theater_tel
    ],
    (err) => {
      if (err) {
        console.log('극장 등록 오류 : ', err);
        return res.status(500).json({
          error: '등록이 완료되지 못했습니다.'
        });
      }

      res.json({
        success: true
      });
    }
  );
});

// 극장 수정
app.put('/theater/:id', (req, res) => {
  const { region_no, theater_name, theater_address, theater_tel } = req.body;
  const { id } = req.params;

  if (
    !region_no ||
    !theater_name ||
    !theater_address ||
    !theater_tel
  ) {
    return res.status(400).json({
      error: '필수 입력사항이 입력되지 않았습니다.'
    });
  }

  connection.query(
    `UPDATE theater
     SET region_no = ?,
         theater_name = ?,
         theater_address = ?,
         theater_tel = ?
     WHERE theater_no = ?`,
    [
      region_no,
      theater_name,
      theater_address,
      theater_tel,
      id
    ],
    (err) => {
      if (err) {
        console.log('극장 수정 오류 : ', err);
        return res.status(500).json({
          error: '수정이 완료되지 못했습니다.'
        });
      }

      res.json({
        success: true
      });
    }
  );
});

// 극장 삭제
app.delete('/theater/:id', (req, res) => {
  const { id } = req.params;

  connection.query(
    'DELETE FROM theater WHERE theater_no = ?',
    [id],
    (err) => {
      if (err) {
        console.log('극장 삭제 오류 : ', err);
        return res.status(500).json({
          error: '삭제가 안되었습니다.'
        });
      }

      res.json({
        success: '삭제가 완료되었습니다.'
      });
    }
  );
});

// 예약된 좌석 조회
app.get('/bookings/seats/:screening_no', (req, res) => {
  const { screening_no } = req.params;

  const sql = `
    SELECT seat_no
    FROM booking
    WHERE screening_no = ?
  `;

  connection.query(sql, [screening_no], (err, result) => {
    if (err) {
      console.error('예약 좌석 조회 실패:', err);
      return res.status(500).json({
        message: '예약 좌석 조회 실패'
      });
    }

    // A1,B1,H2 형태의 좌석 데이터를 배열로 변환
    const reservedSeats = result
      .flatMap((item) => item.seat_no.split(','))
      .map((seat) => seat.trim());

    res.json(reservedSeats);
  });
});


// 예매 취소
app.delete('/bookings/:booking_no', (req, res) => {
  const { booking_no } = req.params;
  const { user_id } = req.body;

  // 회원 아이디 확인
  if (!user_id) {
    return res.status(400).json({
      success: false,
      message: '로그인이 필요합니다.'
    });
  }

  // 해당 회원의 예매 내역만 삭제
  const sql = `
    DELETE FROM booking
    WHERE booking_no = ?
    AND user_id = ?
  `;

  connection.query(
    sql,
    [booking_no, user_id],
    (err, result) => {
      if (err) {
        console.error('예매 취소 오류:', err);

        return res.status(500).json({
          success: false,
          message: '예매 취소 중 오류가 발생했습니다.'
        });
      }

      // 삭제된 예매가 없는 경우
      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          message: '예매 내역을 찾을 수 없습니다.'
        });
      }

      return res.json({
        success: true,
        message: '예매가 취소되었습니다.'
      });
    }
  );
});


// ==================================================
// 서버 실행
// ==================================================

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});

