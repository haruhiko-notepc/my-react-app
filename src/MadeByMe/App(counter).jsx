import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

	const textColor = count >= 10 ? 'red': 'black';

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>状態(State)の練習</h1>
      
			<p style={{ color: textColor, fontSize: '24px'}}>
				現在のカウント: <strong>{count}</strong>
			</p>
      
			{count >= 10 && <p style={{ color: 'red'}}>10を超えました！すごい！</p>}

      <button onClick={() => setCount(count + 1)}>プラス1</button>
      <button onClick={() => setCount(count - 1)}>マイナス1</button>
    
			<div>
				<button onClick={() => setCount(0)} style={{ marginTop: '10px' }}>
					リセット
				</button>	
			</div>
		</div>
  )
}

export default App