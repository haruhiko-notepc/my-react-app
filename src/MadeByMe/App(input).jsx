import { useState } from 'react'

function App() {
  // 入力された文字を保存するためのState（初期値は空っぽ "" ）
	const [text, setText] = useState("")
	
	// 入力欄の内容が変わった時に実行される関数
	const handleChange = (e) => {
		setText(e.target.value)	// 入力された最新の文字をStateに入れる
	} 

  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h1>入力フォームの練習</h1>

			{/* valueにStateを指定し、onChangeでStateを更新する */}
      <input
				type='text'
				value={text}
				onChange={handleChange}
				placeholder='名前を入力してね'
			/>

			<p style={{ marginTop: '20px' }}>
				こんにちは,<strong>{text || "ゲスト"}</strong>さん！
			</p>

			{/* 入力した文字数によって色を変える応用 */}
			<p style={{ color: text.length > 10 ? 'red' : 'gray' }}>
				文字数: {text.length} / 10文字まで
			</p>
		</div>
  )
}

export default App