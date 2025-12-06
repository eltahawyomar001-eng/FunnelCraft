import { auth } from '@/lib/auth';
import { NextResponse } from 'next/server';

export async function getSession() {
  const session = await auth();
  return session;
}

export async function getCurrentUser() {
  const session = await getSession();
  return session?.user;
}

export function unauthorizedResponse() {
  return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
}

export function notFoundResponse(message = 'Not found') {
  return NextResponse.json({ error: message }, { status: 404 });
}

export function badRequestResponse(message = 'Bad request') {
  return NextResponse.json({ error: message }, { status: 400 });
}

export function serverErrorResponse(message = 'Internal server error') {
  return NextResponse.json({ error: message }, { status: 500 });
}
