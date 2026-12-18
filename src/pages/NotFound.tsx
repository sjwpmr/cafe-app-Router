import { Link } from 'react-router'

const NotFound = () => {
  return (
    <div className='empty'>
      <p className="empty-icon">🧐</p>
      <p>존재하지 않는 페이지예요</p>
      <Link to='/' className='btn'>홈으로 가기</Link>
    </div>
  )
}

export default NotFound
