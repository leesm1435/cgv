-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- 호스트: 127.0.0.1
-- 생성 시간: 26-12-23 07:01
-- 서버 버전: 10.11.19-MariaDB
-- PHP 버전: 8.5.13

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- 데이터베이스: `cgv`
--

-- --------------------------------------------------------

--
-- 테이블 구조 `user`
--

CREATE TABLE `user` (
  `user_no` int(11) NOT NULL,
  `user_id` varchar(50) NOT NULL,
  `user_type` char(1) NOT NULL DEFAULT 'u',
  `username` varchar(50) NOT NULL,
  `email` varchar(50) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `user_bd` int(11) DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `created_at` datetime NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- 테이블의 덤프 데이터 `user`
--

INSERT INTO `user` (`user_no`, `user_id`, `user_type`, `username`, `email`, `phone`, `user_bd`, `password`, `created_at`) VALUES
(1, 'user01', 'u', '홍길동', 'hong@test.com', '01012345678', 0, '1234', '2026-12-11 16:51:35'),
(2, 'user02', 'u', '김철수', 'kim@test.com', '01098765432', 0, '1234', '2026-12-11 16:51:35'),
(3, 'user03', 'u', '이영희', 'lee@test.com', '01011112222', 0, '1234', '2026-12-11 16:51:35'),
(5, 'ghdghd', 'u', '홍홍', 'ghd@ghd.com', '010101010', 999999, 'ghdghd', '2026-12-21 16:26:02'),
(6, 'asd11111', 'u', 'fsdaasdf', 'asdfasdf@asdfasdf.com', '123456123456', 123456, '$2b$10$Ea/aAGZ958WIar/AXUA9geiRsLf1tcmco4nOrfr/dSd3.Onxj/OgS', '2026-12-21 16:40:21'),
(8, 'qweqweqweq', 'u', 'qewqwqeewq', 'eqwqew@qewqwe', '1231231', 123123, '$2b$10$vhGPQbZlkISCPhgqgb9lXercHEc9rn9ow11.wDt.3Idnj4B9gCbl2', '2026-12-21 16:40:46'),
(11, 'qweqwe22', 'u', 'qewqwqeewq', 'eqwqew@qewqwe.com', '1231231', 123123, '$2b$10$lossPwM7PUi6AwPgoC4h3.D7F46jSujYhzeyD8Tz.DFEWxAidpCoe', '2026-12-21 16:42:09'),
(17, 'faef1', 'u', 'qewqwqeewq', 'eqwqew@qqwe.com', '1231231', 123123, '$2b$10$4sfMd.7l5DHeCqFuE8lU4.bkuIrM1IPqK/fGP5CIYv0El7/Ff/w.e', '2026-12-21 16:44:27'),
(20, 'asdfasf', 'u', 'asfdasfdfdsa', 'dfsadfdas@sfdafdsa', '123123', 123123, '$2b$10$tt7KwOe1L0B/9kApSxsEpOGeojH0SSKN3YOAEckRdObrsnVQBqrCe', '2026-12-21 16:46:24'),
(24, '12312321', 'u', 'ghd', 'ghd@ghd', '9090', 9090, '$2b$10$QkX3tczewND7kXtc3KawaepW0aauJBwI8S3EgtKZcVA6c/1Au6VC.', '2026-12-21 16:57:59'),
(25, 'ghdguswh0503', 'u', '홍현조', 'ghdguswh0503@gmail.com', '01010011001', 990527, '$2b$10$RQ160KCtLWxsy1rI9ofxUOSTMEXRXr32z1XyLA8HVHrG4NVh8AAmi', '2026-12-21 17:21:59'),
(29, 'fiji', 'u', 'qlqjs', 'qlqjs@ghfh.com', '123456', 123456, '$2b$10$SN1rxhfjvmxzi13dNeC66OtXF9Ycoop7ATldks34ssxsGJroVJgai', '2026-12-21 17:33:37'),
(30, 'asdfsadf', 'u', '1234', '1234@1234', '41414441414', 111111, '$2b$10$rG8IkY8WYz7PfCmjBZKF2ed/bDPVk.NYB0dDfy/.tAtUidgTKA7va', '2026-12-23 14:57:57');

--
-- 덤프된 테이블의 인덱스
--

--
-- 테이블의 인덱스 `user`
--
ALTER TABLE `user`
  ADD PRIMARY KEY (`user_no`),
  ADD UNIQUE KEY `user_id` (`user_id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- 덤프된 테이블의 AUTO_INCREMENT
--

--
-- 테이블의 AUTO_INCREMENT `user`
--
ALTER TABLE `user`
  MODIFY `user_no` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=31;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
