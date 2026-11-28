import './Welcome.css'

function Welcome() {
  return (
    <main>
      <h1>ようこそゲストさん</h1>
      <svg className="cake" viewBox="0 0 200 180" role="img" aria-label="お祝いのケーキ">
        <ellipse cx="100" cy="162" rx="88" ry="10" fill="#d9d4e0" />
        <rect x="35" y="105" width="130" height="55" rx="10" fill="#f7c9a3" />
        <rect x="35" y="105" width="130" height="18" rx="9" fill="#ff8fab" />
        <rect x="55" y="65" width="90" height="42" rx="9" fill="#fbe0c4" />
        <rect x="55" y="65" width="90" height="15" rx="7" fill="#ff8fab" />
        {[75, 100, 125].map((x) => (
          <g key={x}>
            <rect x={x - 3} y="40" width="6" height="26" rx="2" fill="#7bc8f6" />
            <ellipse className="flame" cx={x} cy="31" rx="5" ry="9" fill="#ffb703" />
          </g>
        ))}
      </svg>
    </main>
  )
}

export default Welcome
