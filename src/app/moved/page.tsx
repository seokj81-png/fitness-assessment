// 옛 체력평가 앱의 안내 화면 — 파프짐 OS로 옮긴 뒤 모든 화면 주소가 여기로 온다 (src/middleware.ts)
const NEW_URL = 'https://www.pafgym.app/fitness';

export const metadata = { title: '체력평가가 파프짐 OS로 옮겨졌습니다' };

export default function MovedPage() {
  return (
    <div className="card max-w-xl mx-auto text-center py-12">
      {/* 이 화면에서는 머리줄의 옛 버튼(새 회원님·회원님 목록·앱 설치)을 숨긴다 */}
      <style>{'header nav { display: none !important; }'}</style>
      <h2 className="text-2xl font-bold mb-3">체력평가가 파프짐 OS로 옮겨졌습니다</h2>
      <p className="text-sm mb-2" style={{ color: 'var(--text-2)' }}>
        이제 회원님 체력평가는 파프짐 OS에서 입력하고 봅니다. 이 앱에서는 더 이상 저장되지 않습니다.
      </p>
      <p className="text-sm mb-6" style={{ color: 'var(--text-2)' }}>
        파프짐 OS 로그인 → 「내부 시스템」 → 「체력평가시스템」
      </p>
      <a href={NEW_URL} className="btn-primary inline-block">
        파프짐 OS 체력평가로 가기
      </a>
      <p className="text-xs mt-6" style={{ color: 'var(--text-3)' }}>
        홈 화면에 있는 예전 체력평가 아이콘은 지워 주세요.
      </p>
    </div>
  );
}
