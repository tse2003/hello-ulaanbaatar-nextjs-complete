import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE, adminConfigured, issueSession, passwordMatches, pinLoginEnabled, sameOrigin, sessionCookieOptions } from '../../../../lib/admin-auth';
import { databaseConfigured } from '../../../../lib/mongodb';
import { allowLogin } from '../../../../lib/login-limit';
import { seedContent } from '../../../../lib/content';

export const runtime = 'nodejs';
export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return NextResponse.json({ error: 'Хүсэлт зөвшөөрөгдөөгүй.' }, { status: 403 });
  if (!adminConfigured() || !databaseConfigured()) return NextResponse.json({ error: 'Админ болон database-ийн тохиргоо дутуу байна.' }, { status: 503 });
  try {
    if (!await allowLogin(request, pinLoginEnabled())) return NextResponse.json({ error: 'Хэт олон оролдлого. 15 минутын дараа дахин оролдоно уу.' }, { status: 429 });
    let body: { password?: unknown };
    try { const raw = await request.text(); if (raw.length > 4096) throw new Error(); body = JSON.parse(raw); }
    catch { return NextResponse.json({ error: 'Хүсэлт буруу байна.' }, { status: 400 }); }
    if (!passwordMatches(body?.password)) return NextResponse.json({ error: 'Нууц үг буруу байна.' }, { status: 401 });
    await seedContent();
    const response = NextResponse.json({ ok: true });
    response.cookies.set(ADMIN_COOKIE, issueSession(), sessionCookieOptions);
    return response;
  } catch {
    return NextResponse.json({ error: 'Database-тэй холбогдож чадсангүй. Atlas тохиргоог шалгана уу.' }, { status: 503 });
  }
}
export async function DELETE(request: NextRequest) {
  if (!sameOrigin(request)) return NextResponse.json({ error: 'Хүсэлт зөвшөөрөгдөөгүй.' }, { status: 403 });
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, '', { ...sessionCookieOptions, maxAge: 0 });
  return response;
}
