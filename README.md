# jochanyang.com

[www.jochanyang.com](https://www.jochanyang.com) 첫 화면(게이트페이지)입니다. 블로그·사진·GitHub·YouTube·Instagram으로 이어지는 링크 모음입니다.

- Next.js (정적 내보내기 `out/`), Tailwind CSS 4, lucide 아이콘
- Geist / Geist Mono 글꼴
- 라이트/다크/시스템 테마 전환 (`next-themes`, 저장 키 `theme`)

같은 디자인을 [blog.jochanyang.com](https://blog.jochanyang.com)과 [photo.jochanyang.com](https://photo.jochanyang.com), [video.jochanyang.com](https://video.jochanyang.com)도 함께 씁니다.

## 명령어

```bash
npm ci
npm run dev     # 개발 서버
npm run build   # 정적 파일을 out/ 에 생성
```

배포는 `out/`을 웹 서버의 문서 루트로 복사하는 방식입니다.
