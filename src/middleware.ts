// 옛 체력평가 앱 → 파프짐 OS로 옮긴 뒤 쓰는 미들웨어 (OS 이전 묶음 old-app-notice/)
// - 저장·수정·삭제 API는 막는다(옛 앱 = 보기 전용). 읽기 API(GET)는 마지막 내보내기·숫자 대조용으로 남긴다.
// - 화면 주소는 /moved 안내 화면으로 보낸다(SHOW_OLD_PAGES=true면 옛 화면을 보기 전용으로 계속 보여 줌).
import { NextResponse, type NextRequest } from 'next/server';

const SHOW_OLD_PAGES = false;

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith('/api/')) {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      return NextResponse.json(
        { error: '체력평가가 파프짐 OS로 옮겨졌습니다. OS에서 입력해 주세요.' },
        { status: 410 },
      );
    }
    return NextResponse.next();
  }
  if (pathname === '/moved' || pathname === '/offline' || SHOW_OLD_PAGES) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = '/moved';
  url.search = '';
  return NextResponse.redirect(url);
}

export const config = {
  // 정적 파일·아이콘·서비스워커는 그대로
  matcher: ['/((?!_next/|icons/|favicon|manifest.webmanifest|sw.js|.*\\.(?:png|jpg|svg|ico|css|js)$).*)'],
};
