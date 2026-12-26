(() => {
  "use strict";

  const base = typeof module === "object" ? require("./missions.js") : { PATISSIER_MISSIONS, accepts };

  const VET_MISSIONS = [
    {
      place: "접수대", tag: "사실 찾기", icon: "clipboard", title: "몽이의 진료 카드",
      story: "강아지 몽이가 병원에 왔어. 간호사가 적어 둔 짧은 진료 카드를 끝까지 읽고 아픈 곳을 찾아 줘.",
      clues: ["이름: 강아지 몽이", "아픈 곳: 왼쪽 앞발", "좋아하는 간식: 고구마"],
      clueStyle: "lines",
      question: "진료 카드에 적힌 몽이의 아픈 곳은 어디일까?",
      answer: "앞발",
      options: ["귀", "앞발", "배"],
      hint: "세 줄 중에서 두 번째 줄에 어떤 단어가 적혀 있는지 손가락으로 짚어 봐.",
      win: "딩동댕! 몽이의 왼쪽 앞발을 꼼꼼히 살펴볼 준비가 끝났어."
    },
    {
      place: "대기실", tag: "순서 읽기", icon: "queue", title: "누가 두 번째일까?",
      story: "동물 친구들이 진료를 받으려고 줄을 섰어. 문장을 차근차근 읽고 순서를 떠올려 봐!",
      clues: ["토끼가 먼저 들어갔어.", "고양이가 그 다음에 들어갔어.", "햄스터는 마지막에 들어갔어."],
      clueStyle: "lines",
      question: "두 번째로 진료실에 들어간 친구는 누구일까?",
      answer: "🐱 고양이",
      options: ["🐰 토끼", "🐱 고양이", "🐹 햄스터"],
      hint: "‘먼저 → 다음 → 마지막’ 순서로 동물 세 마리를 머릿속에 줄 세워 봐.",
      win: "정확해! 순서를 아주 잘 읽었어. 이제 다음 친구를 부르자!"
    },
    {
      place: "진료실 1번", tag: "조건 추리", icon: "potionBottle", title: "고양이 약병 찾기",
      story: "선반에 빨강·파랑·노랑 약병 세 개가 있어. 짧은 쪽지를 읽고 고양이에게 줄 약병을 찾아 줘.",
      clues: ["고양이 약은 빨강이 아니야.", "노랑 약병은 강아지 거야."],
      clueStyle: "lines",
      question: "고양이에게 줄 약병은 무슨 색일까?",
      answer: "파랑",
      options: ["빨강", "파랑", "노랑"],
      hint: "쪽지 두 줄을 읽고 고양이 약이 될 수 없는 색을 하나씩 지워 봐.",
      win: "찰칵! 고양이가 먹을 파랑 약병을 딱 골라냈어."
    },
    {
      place: "간식 창고", tag: "문장 읽기", icon: "bone", title: "남은 강아지 간식",
      story: "창고에 강아지 간식 9개와 고양이 간식 5개가 있었어. 그중에서 강아지 간식만 3개 먹었어.",
      clues: ["강아지 간식: 9개", "고양이 간식: 5개", "강아지 간식만 3개 먹음"],
      clueStyle: "lines",
      question: "지금 남아 있는 강아지 간식은 몇 개일까?",
      answer: 6, unit: "개",
      hint: "질문에서 묻는 간식이 어느 동물의 것인지 먼저 확인하고 필요한 숫자만 골라 봐.",
      win: "함정에 안 속았어! 강아지 간식이 6개 남아 있네."
    },
    {
      place: "입원실 복도", tag: "위치 읽기", icon: "doorNum", title: "햄스터의 방 번호",
      story: "입원실에는 1번·2번·3번 방이 나란히 있어. 토끼는 1번 방에 있고, 햄스터는 토끼 바로 옆 방에 쉬고 있대.",
      clues: ["방 순서: 1번 · 2번 · 3번", "토끼: 1번 방", "햄스터: 토끼 바로 옆 방"],
      clueStyle: "lines",
      question: "햄스터는 몇 번 방에 있을까?",
      answer: 2, unit: "번",
      hint: "1번 방 바로 옆에 붙어 있는 방 번호가 하나뿐이야.",
      win: "똑똑! 2번 방에서 햄스터가 해바라기씨를 오물오물 먹고 있어."
    },
    {
      place: "간호사 메모", tag: "대화 이해", icon: "memo", title: "엄마 고양이가 마신 것",
      story: "간호사가 아빠 고양이와 엄마 고양이가 먹은 것을 적어 뒀어. 누가 무엇을 먹었는지 헷갈리지 말고 읽어 봐!",
      clues: ["아빠 고양이: “나는 생선을 다 먹었어.”", "엄마 고양이: “나는 생선은 남기고 우유만 마셨어.”"],
      clueStyle: "lines",
      question: "엄마 고양이가 먹거나 마신 것은 뭐야?",
      answer: "우유",
      options: ["생선", "우유", "고구마"],
      hint: "질문이 ‘아빠’가 아니라 ‘엄마’를 묻고 있어. 두 번째 말풍선을 다시 읽어 봐.",
      win: "잘 읽었어! 엄마 고양이는 생선을 남기고 하얀 것만 마셨네."
    },
    {
      place: "체온계 서랍", tag: "반복 규칙", icon: "heartPaw", title: "서랍 스티커 규칙",
      story: "체온계 서랍에 동물 스티커가 규칙대로 붙어 있는데 마지막 한 칸이 떨어졌어!",
      pattern: ["🐾", "🦴", "❤️", "🐾", "🦴", "❤️", "🐾", "🦴", "?"],
      question: "반복되는 규칙을 보고 빈칸에 들어갈 스티커는?",
      answer: "❤️ 하트",
      options: ["🐾 발바닥", "🦴 뼈다귀", "❤️ 하트"],
      hint: "몇 개씩 한 묶음으로 되풀이되는지 손가락으로 끊어 세어 봐.",
      win: "띠링! 서랍이 열리고 반짝이는 체온계를 꺼냈어."
    },
    {
      place: "약봉지", tag: "문맥 낱말", icon: "bandage", title: "알맞은 말 고르기",
      story: "치료 일지에 빈칸이 하나 뚫려 있어. 앞뒤 문장을 소리 내어 읽고 가장 자연스러운 말을 골라 줘!",
      clues: ["“다친 발에 반창고를 살살 (    ) 주었어요.”"],
      clueStyle: "lines",
      question: "괄호 안에 들어갈 알맞은 말은?",
      answer: "붙여",
      options: ["붙여", "마셔", "던져"],
      hint: "보기 세 개를 차례대로 빈칸에 넣어 읽어 보며 말이 되는지 확인해 봐.",
      win: "말이 쏙 자연스럽게 이어졌어! 반창고 치료 완료."
    },
    {
      place: "영어 진료 차트 ①", tag: "영어 단어", icon: "dogCard", title: "영어 동물 이름 찾기",
      story: "외국에서 온 손님이 보낸 진료 차트에 ‘강아지’를 영어로 써야 해. 알맞은 단어를 골라 줘!",
      question: "‘강아지’에 맞는 영어 단어는 뭐야?",
      answer: "dog",
      options: ["dot", "dog", "dig"],
      pronounce: "dog",
      hint: "세 단어 모두 ‘d’로 시작해. 가운데 모음과 마지막 소리를 천천히 비교해 봐.",
      win: "멋져! 영어 발음을 한 번 듣고 따라 말해 볼래?"
    },
    {
      place: "산책 시간표", tag: "시간 독해", icon: "clock", title: "산책 끝나는 시각",
      story: "강아지 몽이의 하루 시간표를 잘 읽고, 산책을 마치고 돌아오는 시각을 구해 봐.",
      clues: ["오후 1시: 약 먹기", "2시간 뒤: 산책 출발", "산책 시간: 1시간"],
      clueStyle: "lines",
      question: "몽이가 산책을 끝내고 돌아오는 시각은 오후 몇 시일까?",
      answer: 4, unit: "시",
      hint: "약 먹은 시각에서 먼저 출발 시각을 구한 다음, 산책 시간을 더 이어 가 봐.",
      win: "시간표를 완벽하게 읽었어! 딱 오후 4시에 돌아오네."
    },
    {
      place: "사료 창고", tag: "두 단계 계산", icon: "bowl", title: "사료 봉지 계산하기",
      story: "사료 창고에 봉지가 10개 있었어. 아침에 4개를 꺼내 썼고, 오후에 택배로 6개가 새로 왔어.",
      question: "지금 사료 창고에는 봉지가 모두 몇 개 있을까?",
      answer: 12, unit: "개",
      hint: "꺼내 써서 줄어든 수를 먼저 구하고, 새로 온 수를 보태 생각해 봐.",
      win: "계산 척척! 12봉지가 든든하게 채워졌어."
    },
    {
      place: "진료실 문패", tag: "첫 글자 암호", icon: "hospital", title: "네 단어 속 병원 이름",
      story: "문패에 글자가 지워지고 네 개의 그림 단어만 남았어. 단어들 속에 숨은 곳의 이름을 찾아 줘!",
      clues: ["동화", "물고기", "병아리", "원숭이"],
      clueStyle: "words",
      question: "네 단어 속에 숨어 있는 네 글자 이름은 뭐야?",
      answer: ["동물병원"],
      hint: "각 단어의 맨 첫 글자만 왼쪽부터 순서대로 모아 읽어 봐.",
      win: "반짝! 문패에 멋진 간판 불빛이 환하게 켜졌어."
    },
    {
      place: "무게 비교표", tag: "순서 추리", icon: "scale", title: "제일 무거운 친구는?",
      story: "진료실 저울 메모 두 줄을 읽고 가장 무거운 동물 친구를 맞혀 봐.",
      clues: ["토끼는 햄스터보다 무거워.", "강아지는 토끼보다 무거워."],
      clueStyle: "lines",
      question: "세 동물 중 제일 무거운 친구는 누구일까?",
      answer: "🐶 강아지",
      options: ["🐶 강아지", "🐰 토끼", "🐹 햄스터"],
      hint: "가벼운 동물부터 무거운 동물 순으로 세 마리를 한 줄로 세워 봐.",
      win: "정확해! 저울 눈금 읽기에 완전히 성공했어."
    },
    {
      place: "영어 진료 차트 ②", tag: "영어 단어", icon: "catCard", title: "고양이 차트 이름표",
      story: "새로 온 아기 고양이 이름표에 영어 단어를 붙여 주자!",
      question: "‘고양이’에 맞는 영어 단어는 뭐야?",
      answer: "cat",
      options: ["cap", "cat", "cup"],
      pronounce: "cat",
      hint: "끝이 ‘-t’ 소리로 끝나는 단어가 어느 것인지 하나씩 살펴봐.",
      win: "야옹~ 영어 이름표가 완성됐어! 발음도 같이 들어 보자."
    },
    {
      place: "비밀 구급함", tag: "최종 자물쇠", icon: "lock", title: "구급함 3자리 비밀번호",
      story: "마지막 구급함을 열면 칭찬 메달이 들어 있대! 아래 세 줄을 차근차근 풀어 3자리 번호를 입력해 줘.",
      clues: ["첫째 자리: 강아지 다리는 몇 개?", "둘째 자리: 9 - 2", "셋째 자리: 🐾 + 🐾 = 6 일 때 🐾"],
      clueStyle: "lines",
      question: "위에서 아래 순서대로 붙인 3자리 비밀번호는?",
      answer: 473,
      hint: "세 줄의 답을 각각 한 자리 숫자로 먼저 적은 뒤 순서대로 붙여 봐.",
      win: "찰칵! 비밀 구급함 자물쇠가 열렸어! 이제 상자를 열어 줘!"
    }
  ];

  const MAGIC_MISSIONS = [
    {
      place: "도서관 입구", tag: "안내문 읽기", icon: "scroll", title: "규칙에 없는 행동 찾기",
      story: "마법 도서관 문 앞 안내문을 끝까지 읽고, 안내문에 적혀 있지 않은 것을 찾아 줘.",
      clues: ["1. 뛰지 않기", "2. 큰 소리 내지 않기", "3. 책 제자리에 꽂기"],
      clueStyle: "lines",
      question: "안내문 세 줄에 적혀 있지 않은 것은?",
      answer: "간식 먹기",
      options: ["뛰지 않기", "간식 먹기", "책 제자리에 꽂기"],
      hint: "보기 세 개를 안내문 1·2·3번과 하나씩 짝지어 보며 없는 걸 찾아 봐.",
      win: "꼼꼼하게 잘 읽었어! 도서관 문이 스르륵 열렸어."
    },
    {
      place: "우편함", tag: "편지 읽기", icon: "letter", title: "친구가 부탁한 물건",
      story: "마법 학교 친구가 짧은 편지를 보냈어. 편지를 읽고 꼭 챙겨 가야 할 물건을 찾아 줘!",
      clues: ["“유주야, 3층 별빛 방에서 만나!", "오늘은 빗자루를 꼭 챙겨 와 줘.”"],
      clueStyle: "lines",
      question: "편지에서 꼭 챙겨 오라고 한 물건은 뭐야?",
      answer: "빗자루",
      options: ["지팡이", "빗자루", "모자"],
      hint: "두 번째 문장에 ‘꼭 챙겨 와’ 바로 앞에 나오는 낱말을 찾아 봐.",
      win: "준비 완벽! 이제 별빛 방으로 날아갈 수 있겠어."
    },
    {
      place: "물약 선반", tag: "순서 읽기", icon: "potion", title: "맨 마지막 재료는?",
      story: "반짝이 물약 레시피를 읽고 넣는 순서를 기억해 봐.",
      clues: ["먼저 별가루를 넣어.", "다음에 달빛 물을 부어.", "마지막으로 꿀을 한 스푼 넣어."],
      clueStyle: "lines",
      question: "물약을 만들 때 맨 마지막에 넣는 재료는?",
      answer: "꿀",
      options: ["별가루", "달빛 물", "꿀"],
      hint: "‘먼저’와 ‘다음’을 지나 세 번째 문장이 무엇을 말하는지 읽어 봐.",
      win: "보글보글! 황금빛 반짝이 물약이 완성됐어."
    },
    {
      place: "마법 책장", tag: "조건 추리", icon: "books", title: "유주가 찾는 주문책",
      story: "책장에 초록·보라·금색 책이 꽂혀 있어. 단서를 읽고 유주가 찾을 책 색깔을 알아내자.",
      clues: ["찾는 책은 초록색이 아니야.", "금색 책은 교장 선생님 거야."],
      clueStyle: "lines",
      question: "유주가 찾아야 하는 주문책은 무슨 색일까?",
      answer: "보라",
      options: ["초록", "보라", "금색"],
      hint: "조건 두 줄에 걸리는 색깔을 하나씩 빼면 한 가지 색만 남아.",
      win: "반짝! 찾던 주문책을 책장에서 꺼냈어."
    },
    {
      place: "촛불 복도", tag: "반복 규칙", icon: "candle", title: "복도 불빛 채우기",
      story: "어두운 복도에 마법 불빛이 네 개씩 규칙대로 이어져 있는데 마지막 하나가 꺼졌어!",
      pattern: ["🕯️", "🕯️", "✨", "🌙", "🕯️", "🕯️", "✨", "🌙", "🕯️", "🕯️", "✨", "?"],
      question: "빈칸에 들어갈 모양은 무엇일까?",
      answer: "🌙 달",
      options: ["🕯️ 촛불", "✨ 별빛", "🌙 달"],
      hint: "네 개씩 끊어 놓고 매 묶음의 맨 끝자리에 무엇이 오는지 확인해 봐.",
      win: "환하게 불이 켜지면서 비밀 복도가 나타났어!"
    },
    {
      place: "부엉이 우체국", tag: "문장 읽기", icon: "owl", title: "도착한 편지 개수",
      story: "부엉이 세 마리의 기록을 읽고, 오늘 실제로 온 편지가 모두 몇 통인지 세어 봐.",
      clues: ["흰 부엉이: 편지 7통 가져옴", "갈색 부엉이: 편지 6통 가져옴", "검은 부엉이: 오늘은 쉬는 날"],
      clueStyle: "lines",
      question: "오늘 도착한 편지는 모두 몇 통일까?",
      answer: 13, unit: "통",
      hint: "쉬는 날인 부엉이를 빼고 실제로 가져온 편지 수 두 개만 더해 봐.",
      win: "정확해! 기록을 꼼꼼히 읽어서 13통을 맞혔어."
    },
    {
      place: "거울 문", tag: "반대말 찾기", icon: "mirror", title: "거울 주문의 반대말",
      story: "거울 문이 ‘어둡다’의 반대말을 말해야 열린대!",
      clues: ["어둡다 ↔ (    )"],
      clueStyle: "mirror",
      question: "‘어둡다’의 반대말은 무엇일까?",
      answer: "밝다",
      options: ["밝다", "무겁다", "차갑다"],
      hint: "불을 끄면 어둡고, 불을 환하게 켜면 어떤지 떠올려 봐.",
      win: "거울 문이 환하게 빛나며 활짝 열렸어!"
    },
    {
      place: "마법 지팡이 방", tag: "층수 읽기", icon: "stairs", title: "몇 층 올라가야 할까?",
      story: "유주는 지금 1층 식당에 있어. 3층 도서관까지 올라가려면 계단을 몇 층 더 올라가야 할까?",
      clues: ["지금 있는 곳: 1층 식당", "가야 할 곳: 3층 도서관"],
      clueStyle: "lines",
      question: "1층에서 3층까지 몇 층 올라가야 할까?",
      answer: 2, unit: "층",
      hint: "지금 있는 층에서 한 층씩 손가락을 접어 가며 도착할 층까지 세어 봐.",
      win: "사뿐사뿐! 딱 2층 올라가니 도서관 문 앞이야."
    },
    {
      place: "영어 주문서 ①", tag: "영어 단어", icon: "sunWord", title: "빛 주문 단어",
      story: "어두운 책을 밝게 비추려면 ‘해’를 뜻하는 영어 단어가 필요해!",
      question: "‘해’에 맞는 영어 단어는 뭐야?",
      answer: "sun",
      options: ["sun", "run", "fun"],
      pronounce: "sun",
      hint: "맨 첫 글자 소리가 ‘ㅅ’처럼 나는 단어를 찾아 봐.",
      win: "따뜻한 빛이 퍼졌어! 영어 발음도 한 번 들어 보자."
    },
    {
      place: "별자리 칠판", tag: "숫자 규칙", icon: "dial", title: "별 숫자 이어가기",
      story: "칠판에 별 숫자가 같은 간격으로 커지고 있어. 물음표 자리에 들어갈 숫자를 찾아 줘!",
      pattern: ["2", "5", "8", "11", "?"],
      question: "빈칸에 들어갈 숫자는 얼마일까?",
      answer: 14,
      hint: "앞 숫자에서 다음 숫자로 갈 때 얼마씩 늘어나는지 확인해 봐.",
      win: "별자리가 이어지며 황금 열쇠 그림이 떠올랐어!"
    },
    {
      place: "마법사 대화", tag: "대화 이해", icon: "wizardChat", title: "숨겨진 열쇠는 어디에?",
      story: "꼬마 마법사 둘이 대화하고 있어. 두 말을 잘 읽고 열쇠가 있는 곳을 찾아 줘.",
      clues: ["토토: “모자 안에는 열쇠가 없어.”", "미미: “가방에도 없고, 주머니에 들어 있어!”"],
      clueStyle: "lines",
      question: "열쇠가 들어 있는 곳은 어디야?",
      answer: "주머니",
      options: ["모자", "가방", "주머니"],
      hint: "‘없어’라고 한 곳을 지우고 마지막에 남은 장소를 읽어 봐.",
      win: "야호! 쏙 꺼낸 은빛 열쇠가 반짝거려."
    },
    {
      place: "별사탕 항아리", tag: "두 단계 계산", icon: "candyJar", title: "남은 별사탕 세기",
      story: "항아리에 별사탕이 15개 있었어. 친구 6명에게 1개씩 나눠 주고, 잠시 뒤 2개를 더 넣었어.",
      question: "지금 항아리에는 별사탕이 몇 개 있을까?",
      answer: 11, unit: "개",
      hint: "먼저 6개 나눠 준 뒤 남은 수를 구하고, 새로 넣은 수를 보태 봐.",
      win: "반짝이는 별사탕 11개가 딱 남았어!"
    },
    {
      place: "기호 주문", tag: "기호 비밀번호", icon: "cipher", title: "세 모양 비밀 번호",
      story: "주문서 표를 읽고 아래 세 모양을 순서대로 숫자로 바꿔 줘!",
      clues: ["🪄 = 5", "🌙 = 2", "⭐ = 9"],
      clueStyle: "key",
      pattern: ["🌙", "⭐", "🪄"],
      question: "표에 맞는 3자리 비밀 번호는?",
      answer: 295,
      hint: "왼쪽 모양부터 하나씩 위 숫자 표와 짝지어 이어 적어 봐.",
      win: "드르륵! 마법 상자의 띠가 반짝이며 풀렸어."
    },
    {
      place: "영어 주문서 ②", tag: "영어 단어", icon: "bookWord", title: "도서관 표지 단어",
      story: "황금 마법서 표지에 붙일 ‘책’ 영어 단어를 골라 줘!",
      question: "‘책’에 맞는 영어 단어는 뭐야?",
      answer: "book",
      options: ["look", "book", "cook"],
      pronounce: "book",
      hint: "첫 글자 소리가 ‘ㅂ’에 가까운 단어를 찾아 봐.",
      win: "정답이야! 발음을 들으며 크게 한 번 따라 읽어 볼래?"
    },
    {
      place: "황금 마법서", tag: "최종 자물쇠", icon: "magicBook", title: "마지막 3자리 봉인 해제",
      story: "드디어 마지막 황금 마법서야! 세 줄의 문제를 풀어 3자리 봉인 번호를 입력해 줘.",
      clues: ["첫째 자리: 일주일은 며칠?", "둘째 자리: 12 - 9", "셋째 자리: 🌙 + 🌙 = 16 일 때 🌙"],
      clueStyle: "lines",
      question: "세 숫자를 위에서 아래 순서대로 붙인 번호는?",
      answer: 738,
      hint: "달력 한 줄의 날 수부터 떠올리고, 세 답을 각각 한 자리 숫자로 적어 봐.",
      win: "우와! 황금 마법서 봉인이 풀렸어! 이제 책을 펼쳐 줘!"
    }
  ];

  const OCEAN_MISSIONS = [
    {
      place: "산호 문", tag: "방향 읽기", icon: "coral", title: "어느 쪽 동굴로 갈까?",
      story: "입구 표지판에 적힌 길을 끝까지 읽고 올바른 방향을 골라 줘.",
      clues: ["“빨간 산호를 지나면", "왼쪽 동굴로 들어가세요.”"],
      clueStyle: "lines",
      question: "유주가 들어가야 할 동굴은 어느 쪽일까?",
      answer: "왼쪽",
      options: ["왼쪽", "오른쪽", "위쪽"],
      hint: "표지판 두 번째 줄에 적힌 방향 낱말을 그대로 찾아 봐.",
      win: "맞아! 반짝이는 동굴로 헤엄쳐 들어갔어."
    },
    {
      place: "조개 상점", tag: "대화 이해", icon: "shell", title: "진주가 옮겨진 곳",
      story: "이야기 속에서 진주가 처음 있던 곳과 나중에 옮겨진 곳을 구별해서 읽어 봐.",
      clues: ["처음: 진주는 파란 조개에 있었어.", "나중: 바다거북이 분홍 조개로 옮겨 뒀어."],
      clueStyle: "lines",
      question: "지금 진주가 들어 있는 조개는?",
      answer: "분홍 조개",
      options: ["파란 조개", "분홍 조개", "노란 조개"],
      hint: "질문은 ‘처음’이 아니라 ‘지금’ 어디 있는지를 묻고 있어.",
      win: "눈썰미 최고! 두 번째 문장의 변화를 놓치지 않았네."
    },
    {
      place: "해초 숲", tag: "문맥 낱말", icon: "seaweed", title: "어울리는 움직임 찾기",
      story: "물속에서 아기 물고기가 하는 움직임에 가장 알맞은 말을 골라 줘!",
      clues: ["“아기 물고기가 해초 사이로 재빠르게 (    ) 갔어요.”"],
      clueStyle: "lines",
      question: "괄호 안에 들어갈 알맞은 말은?",
      answer: "헤엄쳐",
      options: ["헤엄쳐", "걸어", "날아"],
      hint: "바닷속 물고기가 어떻게 이동하는지 생각하며 보기 세 개를 넣어 읽어 봐.",
      win: "찰랑찰랑! 물고기와 함께 해초 숲을 통과했어."
    },
    {
      place: "불가사리 정원", tag: "조건 추리", icon: "starfish", title: "깨어 있는 길 안내자",
      story: "분홍·노랑·하늘 불가사리 중에서 길 안내를 해 줄 친구를 찾아 줘.",
      clues: ["길 안내자는 노랑이 아니야.", "하늘 불가사리는 잠자는 중이야."],
      clueStyle: "lines",
      question: "지금 길 안내를 해 줄 불가사리는 무슨 색?",
      answer: "분홍",
      options: ["분홍", "노랑", "하늘"],
      hint: "안내할 수 없는 색 두 개를 지우면 딱 한 가지 색이 남아.",
      win: "반가워! 깨어 있는 친구가 반짝이는 길을 알려 줬어."
    },
    {
      place: "물방울 길", tag: "반복 규칙", icon: "bubbles", title: "바닷길 규칙 채우기",
      story: "바닷길 표식이 네 개씩 한 묶음으로 이어져 있어. 마지막 빈칸을 채워 줘!",
      pattern: ["🐚", "🐠", "🫧", "🫧", "🐚", "🐠", "🫧", "🫧", "🐚", "🐠", "🫧", "?"],
      question: "빈칸에 들어갈 모양은 무엇일까?",
      answer: "🫧 물방울",
      options: ["🐚 소라", "🐠 물고기", "🫧 물방울"],
      hint: "소라부터 네 개씩 끊어 보면 똑같은 모양이 연달아 두 번 나오는 곳이 보여.",
      win: "뽀글뽀글! 물방울 다리가 반짝이며 펼쳐졌어."
    },
    {
      place: "바다거북 택배", tag: "문장 읽기", icon: "turtle", title: "조개만 모두 몇 개?",
      story: "바다거북 바구니에 무엇이 몇 개 들었는지 잘 읽고, 조개 개수만 더해 봐.",
      clues: ["바구니: 조개 7개, 돌멩이 4개", "추가: 조개 5개를 더 담음"],
      clueStyle: "lines",
      question: "지금 바구니에 있는 조개는 모두 몇 개일까?",
      answer: 12, unit: "개",
      hint: "질문이 ‘돌멩이’는 묻지 않아. 조개 숫자 두 개만 찾아 더해 봐.",
      win: "깔끔하게 맞혔어! 돌멩이 숫자 함정에 안 걸렸네."
    },
    {
      place: "소라 전화기", tag: "거꾸로 암호", icon: "dolphin", title: "거꾸로 들린 이름",
      story: "파도 소리 때문에 바다 친구 이름이 거꾸로 들렸어! 반대로 읽어 진짜 이름을 찾아 줘.",
      clues: ["래고돌"],
      clueStyle: "mirror",
      question: "거꾸로 들린 ‘래고돌’의 진짜 이름은?",
      answer: ["돌고래"],
      hint: "오른쪽 끝 글자부터 왼쪽 방향으로 하나씩 읽어 봐.",
      win: "끼익끼익! 귀여운 바다 친구가 인사를 건넸어."
    },
    {
      place: "진주 상자", tag: "순서 추리", icon: "scale", title: "가운데 크기 친구는?",
      story: "크기를 비교한 메모를 읽고 제일 큰 것도, 제일 작은 것도 아닌 친구를 골라 줘.",
      clues: ["고래는 상어보다 커.", "상어는 아기 물고기보다 커."],
      clueStyle: "lines",
      question: "세 바다 친구 중 가운데 크기는 누구야?",
      answer: "🦈 상어",
      options: ["🐋 고래", "🦈 상어", "🐠 아기 물고기"],
      hint: "큰 친구부터 작은 친구 순서로 세 마리를 나란히 줄 세워 가운데를 봐.",
      win: "정확해! 크기 순서를 딱 이해했어."
    },
    {
      place: "영어 바다 지도 ①", tag: "영어 단어", icon: "fishWord", title: "지도 속 영어 표식",
      story: "인어 왕국 지도에 ‘물고기’ 영어 표식을 붙이면 길이 열린대!",
      question: "‘물고기’에 맞는 영어 단어는 뭐야?",
      answer: "fish",
      options: ["dish", "fish", "wish"],
      pronounce: "fish",
      hint: "맨 앞 글자가 ‘f’로 시작하는 단어를 찾아 봐.",
      win: "반짝! 물고기 떼가 다음 길을 열어 줬어."
    },
    {
      place: "해마 경주", tag: "순위 독해", icon: "seahorse", title: "2등으로 들어온 해마는?",
      story: "세 마리 해마가 경주를 했어. 짧은 기록을 읽고 2등을 맞혀 봐!",
      clues: ["파랑 해마가 1등이야.", "빨강 해마는 노랑 해마보다 늦게 왔어."],
      clueStyle: "lines",
      question: "2등으로 도착한 해마는 누구일까?",
      answer: "노랑 해마",
      options: ["파랑 해마", "노랑 해마", "빨강 해마"],
      hint: "1등을 먼저 두고, 남은 두 친구 중 누가 먼저 왔는지 확인해 봐.",
      win: "멋진 추리야! 순서를 거꾸로 헷갈리지 않고 딱 찾았네."
    },
    {
      place: "산호초 계단", tag: "묶음 덧셈", icon: "pearl", title: "조개 속 진주 세기",
      story: "조개 1개에 진주가 2개씩 들어 있어. 유주가 조개 6개를 모았어!",
      question: "진주는 모두 몇 개 있을까?",
      answer: 12, unit: "개",
      hint: "조개 6개를 떠올리고, 한 개마다 2씩 차례대로 뛰어 세어 봐.",
      win: "반짝이는 진주 12개가 계단을 환하게 비춰 줬어."
    },
    {
      place: "보물 지도", tag: "기호 방정식", icon: "mapIcon", title: "물고기 숫자 구하기",
      story: "조개와 물고기의 숫자를 첫 번째 식부터 차례대로 알아내 보자!",
      clues: ["🐚 + 🐚 = 10", "🐚 + 🐠 = 14"],
      clueStyle: "lines",
      question: "그렇다면 🐠은 어떤 숫자일까?",
      answer: 9,
      hint: "똑같은 수 두 개를 더해 10이 되는 수를 먼저 찾고, 두 번째 식을 계산해 봐.",
      win: "보물 지도의 비밀 숫자를 멋지게 풀었어!"
    },
    {
      place: "모래 글씨", tag: "초성 추리", icon: "sand", title: "조개 속 하얀 보물",
      story: "파도가 지나가며 모래 글씨의 자음만 남겼어. 조개 안에서 반짝이는 하얗고 동그란 보물의 이름이야.",
      clues: ["ㅈ ㅈ"],
      clueStyle: "mirror",
      question: "초성 ‘ㅈ ㅈ’에 맞는 두 글자 보물 이름은?",
      answer: ["진주"],
      hint: "두 글자 모두 자음 ‘ㅈ’으로 시작해. 앞 글자에는 ‘ㅣ’, ‘ㄴ’ 받침이 떠올라 볼까?",
      win: "맞아! 반짝이는 동그란 보물이 모래 위로 떠올랐어."
    },
    {
      place: "영어 바다 지도 ②", tag: "영어 단어", icon: "seaWord", title: "인어 왕국 문 열기",
      story: "왕국 문 앞에 ‘바다’를 뜻하는 영어 단어가 새겨져 있어!",
      question: "‘바다’에 맞는 영어 단어는 뭐야?",
      answer: "sea",
      options: ["sea", "tea", "pea"],
      pronounce: "sea",
      hint: "세 단어 모두 ‘-ea’로 끝나. 맨 앞 글자 소리가 ‘ㅅ’인 걸 찾아 봐.",
      win: "철썩! 영어 발음과 함께 왕국 문이 활짝 열렸어."
    },
    {
      place: "인어 왕국 보물상자", tag: "최종 자물쇠", icon: "treasure", title: "보물상자 3자리 비밀번호",
      story: "마지막 보물상자야! 아래 세 줄을 하나씩 풀어서 3자리 비밀번호를 맞춰 줘.",
      clues: ["첫째 자리: 문어 다리는 몇 개?", "둘째 자리: 14 - 8", "셋째 자리: 🫧 + 🫧 = 4 일 때 🫧"],
      clueStyle: "lines",
      question: "세 숫자를 위에서 아래 순서대로 붙인 번호는?",
      answer: 862,
      hint: "문어 다리 수를 먼저 떠올리고, 세 줄의 답을 각각 한 자리씩 순서대로 붙여 봐.",
      win: "딸깍! 반짝이는 산호초 보물상자가 열렸어! 이제 열어 보자!"
    }
  ];

  const ESCAPE_THEMES = [
    {
      id: "patissier",
      emoji: "🧁",
      shortTitle: "파티쉐 공방",
      brandSub: "PATISSIER ESCAPE",
      eyebrow: "BRAIN ESCAPE · 15 PUZZLES",
      titleHtml: "유주의<br><em>비밀 파티쉐 공방</em>",
      cover: "patissier-cover.svg",
      coverAlt: "꼬마 파티쉐 유주가 무지개 케이크를 꾸미는 아늑한 베이커리 공방",
      captionLeft: "YUJU PATISSERIE",
      captionRight: "두뇌 퍼즐",
      summary: "마을 축제 날, 장난꾸러기 크림 요정이 주방 재료함 15개를 자물쇠로 잠가 버렸어! 15개의 두뇌 퍼즐을 풀어 황금 오븐을 열어 보자!",
      note: "두뇌 퍼즐 · 수/규칙/추리/영어",
      routeLabel: "황금 오븐 열쇠",
      progressEmoji: "🧁",
      startLabel: "공방 탐험 시작!",
      resumeLabel: "이어서 풀기",
      endingLabel: "케이크 엔딩 보기",
      unlockedBadge: "자물쇠 해제 🧁",
      nextToFinale: "황금 오븐으로!",
      finaleIcon: "cake",
      readyTitle: "황금 오븐 잠금 해제!",
      readyBadge: "15 / 15 · 오븐 문 열기",
      readyStory: "열다섯 개의 퍼즐 자물쇠를 모두 풀었어! 오븐 안에서 달콤하고 따뜻한 향기가 솔솔 피어올라.",
      readyQuestion: "유주가 직접 황금 오븐 문을 열어 케이크를 꺼내 줘!",
      launchLabel: "황금 오븐 열기! 🎂",
      doneTitle: "무지개 케이크 대성공!",
      doneBadge: "GRAND OPEN · 최고의 파티쉐",
      doneStory: "황금 오븐 문이 열리자 달콤한 딸기·생크림 향기가 온 마을에 퍼졌어! 크림 요정도 깜짝 놀라며 엄지를 척 들어 올렸어.",
      doneQuote: "“축하해, 천재 파티쉐 유주! 15개의 비밀 자물쇠를 전부 풀어냈어!”",
      rewardTitle: "🎁 꼬마 파티쉐 축하 선물 힌트",
      missions: base.PATISSIER_MISSIONS
    },
    {
      id: "vet",
      emoji: "🐾",
      shortTitle: "비밀 동물 병원",
      brandSub: "ANIMAL CLINIC",
      eyebrow: "READING ESCAPE · 15 PUZZLES",
      titleHtml: "유주의<br><em>비밀 동물 병원</em>",
      cover: "vet-cover.svg",
      coverAlt: "꼬마 수의사 유주가 강아지, 고양이, 토끼 친구들을 돌보는 따뜻한 동물 병원",
      captionLeft: "YUJU VET CLINIC",
      captionRight: "독해 · 추리",
      summary: "아기 동물들이 찾아왔는데 진료 카드와 쪽지가 뒤섞여 버렸어! 짧은 글을 꼼꼼히 읽고 15개의 퍼즐을 풀어 구급함을 열어 보자!",
      note: "독해 집중 · 카드/순서/대화 읽기",
      routeLabel: "칭찬 메달 열쇠",
      progressEmoji: "🐾",
      startLabel: "진료 시작하기!",
      resumeLabel: "이어서 진료하기",
      endingLabel: "엔딩 보기",
      unlockedBadge: "치료 성공 🐾",
      nextToFinale: "구급함으로!",
      finaleIcon: "medal",
      readyTitle: "비밀 구급함 잠금 해제!",
      readyBadge: "15 / 15 · 칭찬 메달 대기",
      readyStory: "열다섯 장의 진료 기록을 끝까지 잘 읽고 풀어냈어! 아픈 동물 친구들이 모두 씩씩해졌어.",
      readyQuestion: "유주가 직접 구급함을 열어 칭찬 메달을 꺼내 줘!",
      launchLabel: "구급함 열기! 🏅",
      doneTitle: "동물 병원 진료 대성공!",
      doneBadge: "CLEAR · 최고의 동물 박사",
      doneStory: "강아지·고양이·토끼·햄스터가 모두 건강해져서 꼬리를 흔들며 유주에게 박수를 보냈어!",
      doneQuote: "“고마워, 최고의 동물 박사 유주! 글을 정말 꼼꼼히 잘 읽었어!”",
      rewardTitle: "🎁 동물 박사 축하 선물 힌트",
      missions: VET_MISSIONS
    },
    {
      id: "magic",
      emoji: "🪄",
      shortTitle: "마법 학교 도서관",
      brandSub: "MAGIC LIBRARY",
      eyebrow: "READING ESCAPE · 15 PUZZLES",
      titleHtml: "별빛<br><em>마법 학교 도서관</em>",
      cover: "magic-cover.svg",
      coverAlt: "별빛 가득한 마법 학교 도서관에서 별 지팡이를 든 꼬마 마법사 유주",
      captionLeft: "STARLIGHT LIBRARY",
      captionRight: "독해 · 규칙",
      summary: "황금 마법서가 잠겨서 별빛 축제가 멈춰 버렸어! 도서관 안내문, 편지, 대화를 차근차근 읽고 15개 봉인을 풀어 보자!",
      note: "독해 집중 · 안내문/편지/반대말",
      routeLabel: "별빛 봉인 열쇠",
      progressEmoji: "🪄",
      startLabel: "도서관 입장!",
      resumeLabel: "이어서 탐험하기",
      endingLabel: "엔딩 보기",
      unlockedBadge: "봉인 해제 ✨",
      nextToFinale: "황금 마법서로!",
      finaleIcon: "magicBook",
      readyTitle: "황금 마법서 봉인 해제!",
      readyBadge: "15 / 15 · 마법서 열기",
      readyStory: "열다섯 개의 마법 기록을 모두 해독했어! 황금 마법서에서 별빛이 반짝반짝 새어 나와.",
      readyQuestion: "유주가 직접 황금 마법서를 펼쳐 주문을 완성해 줘!",
      launchLabel: "황금 마법서 열기! ✨",
      doneTitle: "별빛 축제 대성공!",
      doneBadge: "CLEAR · 별빛 대마법사",
      doneStory: "도서관의 책들이 하늘로 날아오르며 별빛을 뿜었어! 부엉이들도 기뻐하며 날개를 펄럭였어.",
      doneQuote: "“축하해, 별빛 대마법사 유주! 어떤 마법 글도 척척 읽어냈어!”",
      rewardTitle: "🎁 별빛 마법사 축하 선물 힌트",
      missions: MAGIC_MISSIONS
    },
    {
      id: "ocean",
      emoji: "🌊",
      shortTitle: "산호초 인어 왕국",
      brandSub: "CORAL KINGDOM",
      eyebrow: "READING ESCAPE · 15 PUZZLES",
      titleHtml: "반짝<br><em>산호초 인어 왕국</em>",
      cover: "ocean-cover.svg",
      coverAlt: "알록달록한 산호초와 돌고래, 바다거북, 진주 조개가 빛나는 바닷속 인어 왕국",
      captionLeft: "CORAL KINGDOM",
      captionRight: "독해 · 추리",
      summary: "바닷속 보물상자의 열쇠가 산호초 곳곳에 흩어졌어! 표지판과 바다 친구들의 말을 끝까지 읽고 15개 퍼즐을 풀어 보자!",
      note: "독해 집중 · 방향/순위/변화 읽기",
      routeLabel: "진주 열쇠",
      progressEmoji: "🫧",
      startLabel: "바다 탐험 시작!",
      resumeLabel: "이어서 탐험하기",
      endingLabel: "엔딩 보기",
      unlockedBadge: "열쇠 획득 🫧",
      nextToFinale: "보물상자로!",
      finaleIcon: "treasure",
      readyTitle: "보물상자 잠금 해제!",
      readyBadge: "15 / 15 · 상자 열기",
      readyStory: "열다섯 개의 바다 단서를 모두 모아 보물상자 앞에 도착했어! 상자 사이로 진주 빛이 반짝여.",
      readyQuestion: "유주가 직접 산호초 보물상자를 열어 줘!",
      launchLabel: "보물상자 열기! 🐚",
      doneTitle: "인어 왕국 보물 발견!",
      doneBadge: "CLEAR · 산호초 탐험왕",
      doneStory: "무지갯빛 진주와 물방울이 바닷속 가득 퍼졌어! 돌고래와 바다거북이 유주를 응원하며 춤을 췄어.",
      doneQuote: "“대단해, 산호초 탐험왕 유주! 바다 친구들 이야기에 귀를 잘 기울였어!”",
      rewardTitle: "🎁 바다 탐험왕 축하 선물 힌트",
      missions: OCEAN_MISSIONS
    }
  ];

  if (typeof module === "object") {
    module.exports = { ESCAPE_THEMES, accepts: base.accepts };
  } else {
    window.ESCAPE_THEMES = ESCAPE_THEMES;
  }
})();
