export function getHelloMessage( params ) {
	return { message: "Hello from lib/hello.js!" }
}

export function postHelloMessage( name ) {
	return { message: `Hello, ${name}!` }
}
