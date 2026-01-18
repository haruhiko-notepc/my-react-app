import { useState } from 'react'

export default function App() {
  const [todoText, setTodoText] = useState("");

  return (
    <div style={{ padding: '20px' }}>
      <input 
        value={todoText} 
        onChange={(e) => setTodoText(e.target.value)} 
      />
      <p>入力中の文字: {todoText}</p>
    </div>
  );
}