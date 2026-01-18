import { motion } from 'framer-motion';

export default function App() {
	return (
		<div style={{
			width: '100vw', 
			height: '100vh',
			background: '#f0f0f0',
			overflow: 'hidden',
			display: 'flex',
			flexDirection: 'column',
			alignItems: 'center',
			paddingTop: '50px'
		}}>
			<h1>ドラッグして遊ぼう！</h1>
			<p>好きな場所に移動させてみてね</p>

			{/* ドラッグ可能な要素 */}
			<motion.div
				drag	// これを書くだけで、マウスでもスマホのタッチでも動かせるようになります。
				dragConstraints={{	// ドラッグできる範囲を制限します。これを書かないと、画面の外までどこまでも飛んでいってしまいます。 
					left: -200,
					right: 200,
					top: -200,
					bottom: 200
				}}
				dragElastic={0.2}	// // 範囲外に引っ張った時の「ゴムのような弾力」
				whileTap={{		// クリック（タップ）している間だけ見た目を変える設定です。今回は「ちょっと小さくなる」演出を入れています。
					scale: 0.9,	// 掴んだ時に少し小さくする
					cursor: "grabbing"
				}}
				style={{
					width: 150,
					height: 150,
					cursor: 'grab',
				}}	
			>
				{/* 外部から取り込んだイラスト(画像） */}
				<img
					src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
					alt="イラスト"
					style={{
						width: '100%',
						height: '100%',
						pointerEvents: 'none'	// 画像（imgタグ）自体がマウスの動きを邪魔しないようにするおまじないです。
					}}
				/>
			</motion.div>	
		</div>
	);
}

