import { NextRequest, NextResponse } from 'next/server';
import { ADMIN_COOKIE, sameOrigin, validSession } from '../../../../../lib/admin-auth';
import { isPageSlug, savePageContent } from '../../../../../lib/content';
import { ValidationError } from '../../../../../lib/content-validation';

export const runtime = 'nodejs';
export async function PUT(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  if (!sameOrigin(request)) return NextResponse.json({ error: 'Хүсэлт зөвшөөрөгдөөгүй.' }, { status: 403 });
  if (!validSession(request.cookies.get(ADMIN_COOKIE)?.value)) return NextResponse.json({ error: 'Дахин нэвтэрнэ үү.' }, { status: 401 });
  const { slug } = await params;
  if (!isPageSlug(slug)) return NextResponse.json({ error: 'Хуудас олдсонгүй.' }, { status: 404 });
  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 500_000) return NextResponse.json({ error: 'Контентын хэмжээ хэтэрсэн.' }, { status: 413 });
    body = JSON.parse(raw);
  } catch { return NextResponse.json({ error: 'Өгөгдлийн бүтэц буруу байна.' }, { status: 400 }); }
  try {
    const page = await savePageContent(slug, body);
    return NextResponse.json({ page });
  } catch (error) {
    if (error instanceof ValidationError) return NextResponse.json({ error: error.message }, { status: 400 });
    return NextResponse.json({ error: 'Хадгалж чадсангүй. Database холболтыг шалгана уу.' }, { status: 503 });
  }
}
