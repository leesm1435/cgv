const express = require('express'); //express 기본 라우팅
const app = express(); //express 기본 라우팅
const port = 9070; //백엔드 서버포트
const SECRET_KEY = 'cgv-secret-key-1234';
const cors = require('cors'); //특정 출처 주소에서 요청한 내용을 허용하기 ㅜ이함
const jwt = require('jsonwebtoken'); 
const bcrypt = require('bcrypt'); 

app.use(cors());
app.use(express.json());

const mysql = require('mysql');
const connection = mysql.createConnection({
  host:'localhost',
  user:'root',
  password:'',
  database:'cgv'
})
// db접속시 에러가 나는 경우와 접속 성공시 메세지띄우기
connection.connect((err)=>{
  if(err){
    console.error('MYSql 연결 실패 :'+ err)
    return
  }
  console.log('MYSql DB연결성공')
})
// npm run dev 실행시 콘솔모드에 내용 출력하기
app.listen(port, ()=>{
  console.log('listening...') //백엔드 서버 동작중
})


// 방법 1 app
// get 조회하기 select ~
  // sql쿼리문을 작성하여 데이터를 조회한후에 위 주소로 데이터 출력확인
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