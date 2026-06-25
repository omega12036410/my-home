# 신승재 - 모바일 자기소개 홈페이지

모바일 기기에 최적화된 개인 소개 페이지입니다.

## 미리보기

- 프로필 히어로 영역 (이름, 직함, 소셜 링크)
- 소개 및 학력
- 기술 스택
- 경력사항
- 연락처

## 파일 구조

```
my-home/
├── index.html      # 메인 페이지
├── style.css       # 스타일 (모바일 퍼스트, 430px 고정 너비)
├── script.js       # 데이터 로드 및 렌더링
└── profile.js      # 프로필 데이터 (이곳만 수정하면 됩니다)
```

## 실행 방법

별도 서버 없이 `index.html` 파일을 브라우저에서 바로 열면 됩니다.

## 내용 수정 방법

`profile.js` 파일만 수정하면 페이지 내용이 자동으로 반영됩니다.

```js
const PROFILE = {
  "name": "이름",
  "title": "직함",
  "tagline": "한 줄 소개",
  "avatar": "프로필 사진 경로 또는 URL",  // 비워두면 기본 아이콘 표시
  "about": "자기소개 본문",
  "contact": {
    "email": "이메일",
    "phone": "전화번호",
    "location": "위치"
  },
  "social": [
    { "name": "GitHub", "url": "https://github.com/...", "icon": "github" }
  ],
  "skills": [
    { "category": "카테고리명", "items": ["기술1", "기술2"] }
  ],
  "career": [
    {
      "company": "회사명",
      "position": "직책",
      "period": "기간",
      "description": "업무 내용"
    }
  ],
  "education": [
    {
      "school": "학교명",
      "major": "전공",
      "period": "기간"
    }
  ],
  "theme": {
    "primaryColor": "#4F46E5",    // 메인 색상
    "secondaryColor": "#7C3AED"   // 보조 색상
  }
};
```

## 지원 소셜 아이콘

| icon 값 | 표시 |
|---------|------|
| `github` | 🐙 |
| `linkedin` | 💼 |
| `instagram` | 📸 |
| `twitter` | 🐦 |
| `youtube` | ▶️ |
| `blog` | ✍️ |
