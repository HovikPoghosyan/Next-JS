'use client';

const ErrorBoundary = ({ error, reset }) => {
	console.log('error: ', { error });
	return (
		<div className="content">
			<h2>Something went wrong!</h2>
			<p>{error.message}</p>
			<button className="btn" onClick={reset}>Reset</button>
		</div>
	)
}

export default ErrorBoundary;
