import { useNavigate } from 'react-router'

function Home() {
  const navigate = useNavigate()

  return (
    <main>
      <h1>e2e デモ</h1>
      <button type="button" onClick={() => navigate('/welcome')}>
        ようこそ画面へ
      </button>
    </main>
  )
}

export default Home
