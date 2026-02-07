import { NextResponse } from 'next/server'

import { getHelloMessage, postHelloMessage } from "@/lib/hello";

export async function GET() {
	const response = getHelloMessage();
	return NextResponse.json(response);
}

export async function POST( request ) {
	const data = await request.json();
	const { name } = data;
	const response = postHelloMessage(name);
	return NextResponse.json(response);
}
