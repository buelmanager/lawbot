// 옛 사이트의 스크립트 자리(config.js, 그 밖의 모든 .js)에 둔다.
// 옛 사이트는 화면을 1년 동안 저장해 두라고 했다. 저장된 화면은 서버에 묻지 않고 열리므로 서버의 이동 규칙이 닿지 않는다.
// 저장된 첫 화면과 채팅 화면도 이 파일은 늘 새로 받으니, 여기서 새 주소로 보낸다. 옛 주소의 꼴은 새 사이트가 알아듣는다.
location.replace('https://lawbot-public.vercel.app' + location.pathname + location.search);
