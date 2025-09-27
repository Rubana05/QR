// app/api/judge0/route.ts (Next.js App Router)
import { NextRequest, NextResponse } from 'next/server';

const RAPIDAPI_HOST = 'judge0-ce.p.rapidapi.com';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const res = await fetch(`https://${RAPIDAPI_HOST}/submissions?base64_encoded=false&wait=false`, {
    method: 'POST',
    headers: {
      'X-RapidAPI-Key': process.env.RAPIDAPI_KEY as string,
      'X-RapidAPI-Host': RAPIDAPI_HOST,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
    cache: 'no-store',
  });
  const text = await res.text();
  return new NextResponse(text, { status: res.status, headers: { 'Content-Type': res.headers.get('Content-Type') || 'application/json' } });
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get('token');
  if (!token) return NextResponse.json({ error: 'token is required' }, { status: 400 });

  const fields = 'stdout,stderr,compile_output,message,status,time,memory,token';
  const res = await fetch(`https://${RAPIDAPI_HOST}/submissions/${token}?base64_encoded=false&fields=${encodeURIComponent(fields)}`, {
    method: 'GET',
    headers: {
      'X-RapidAPI-Key': process.env.RAPIDAPI_KEY as string,
      'X-RapidAPI-Host': RAPIDAPI_HOST,
    },
    cache: 'no-store',
  });
  const text = await res.text();
  return new NextResponse(text, { status: res.status, headers: { 'Content-Type': res.headers.get('Content-Type') || 'application/json' } });
}
