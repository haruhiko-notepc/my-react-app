import { motion } from 'framer-motion';
import myImage from './assets/spaceShips.png';

export default function App() {
	return (
		<div style={{ textAlign: 'center' }}>
			<h1>ドラッグしてみて！</h1>
			<motion.img
				src={myImage}
				drag
				style={{ width: '50px', cursor: 'grab'}}
			/>
		</div>
	);
}

