'use client'

async function getMessageFromApi(params) {
	const response = await fetch('/api/hello')
	return response.json();
}

const ButtonGetRequest = () => {

	const clickHandler = async () => {
		const { message } = await getMessageFromApi();
		alert(message);
	}

	return (
		<button
			className="btn btn-ghost"
			onClick={clickHandler}
		>Get Message</button>
	);
};

export default ButtonGetRequest;
