import { useState } from 'react'

export default function App() {
	// 1. 入力中の文字を管理するState
	const [todoText, setTodoText] = useState("");

	// 2. ToDoのリスト（配列）を管理するState
	const [todoList, setTodoList] = useState([]);

	// 追加ボタンを押したときの処理
	const onClickAdd = () => {
		if (todoText === "") return;  // 空なら何もしない  
	
		// 現在のリストに、新しい文字を追加した「新しい配列」を作る
		const newTodo = [...todoList, todoText];
		setTodoList(newTodo);
		setTodoText("");  // 入力欄を空にする
	};

	return (
		<div style={{ padding: '20px' }}>
			<h1>シンプルToDo</h1>

			<input 
				placeholder='ToDoを入力'
				value={todoText}
				onChange={(e) => setTodoText(e.target.value)}
			/>
			<button onClick={onClickAdd}>追加</button>

			<ul>
				{/* 3. 配列の中身をループして表示する（mapメソッド） */}
				{todoList.map((todo, index) => (
					<li key={index}>{todo}</li>
				))}
			</ul>
		</div>
	);
}

