'use client'

import { useState } from 'react';

function WrongPage() {
	const [shouldThrow, setShouldThrow] = useState(false);

	if (shouldThrow) {
		throw new Error('This is a test error');
	}

	return (
		<section className="content">
			<button className="btn" onClick={() => setShouldThrow(true)}>Throw Error</button>
		</section>
	);
}

export default WrongPage;
