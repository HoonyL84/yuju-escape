const PATISSIER_MISSIONS = [
  {
    place: "앞치마 옷장", tag: "첫 글자 암호", icon: "apron", title: "칠판에 숨은 비밀 메뉴",
    story: "크림 요정이 앞치마 옷장을 잠그고 칠판에 이상한 단어 다섯 개를 적어 뒀어. 단어들 속에 유주가 만들 비밀 케이크 이름이 숨어 있대!",
    clues: ["딸기", "기차", "케이스", "이불", "크레파스"],
    clueStyle: "words",
    question: "다섯 단어 속에 숨어 있는 케이크 이름은 뭐야?",
    answer: ["딸기케이크"],
    hint: "다섯 단어의 맨 앞 글자만 왼쪽부터 하나씩 이어 읽어 봐.",
    win: "찰칵! 옷장이 열리고 분홍 파티쉐 앞치마를 꺼냈어."
  },
  {
    place: "계량컵 선반", tag: "두 단계 계산", icon: "eggs", title: "사라진 달걀 세기",
    story: "그릇에 달걀이 12개 있었어. 유주가 반죽에 5개를 쓰고, 잠시 뒤 장바구니에서 4개를 더 꺼내 그릇에 넣었어.",
    question: "지금 그릇에 남아 있는 달걀은 모두 몇 개일까?",
    answer: 11, unit: "개",
    hint: "먼저 쓰고 남은 개수를 구한 다음, 새로 넣은 개수를 생각해 봐.",
    win: "정확해! 달걀 11개가 딱 맞게 준비됐어."
  },
  {
    place: "쿠키 틀 서랍", tag: "반복 규칙", icon: "cookie", title: "쿠키 트레이의 빈 자리",
    story: "오븐 트레이에 모양 틀을 규칙대로 줄 세워 놨는데, 맨 마지막 한 칸이 비어 있어! 순서를 살펴보고 빈칸을 채워 줘.",
    pattern: ["🍪", "🍓", "🍓", "⭐", "🍪", "🍓", "🍓", "⭐", "🍪", "🍓", "🍓", "?"],
    question: "반복되는 규칙을 보고 빈칸에 들어갈 모양을 골라 줘!",
    answer: "⭐ 별",
    options: ["🍪 쿠키", "🍓 딸기", "⭐ 별"],
    hint: "몇 개가 한 묶음으로 반복되는지 손가락으로 짚으면서 끊어 봐.",
    win: "쿠키 틀 서랍이 스르륵 열렸어! 반짝이는 별 모양 틀을 찾았어."
  },
  {
    place: "온도 다이얼", tag: "숫자 규칙", icon: "dial", title: "오븐 온도 맞추기",
    story: "오븐 예열 다이얼의 마지막 눈금이 지워졌어. 앞의 숫자들이 커지는 규칙을 찾아 마지막 숫자를 맞춰 줘!",
    pattern: ["3", "6", "9", "12", "?"],
    question: "규칙을 보고 빈칸에 들어갈 숫자는 얼마일까?",
    answer: 15, unit: "도",
    hint: "앞 숫자에서 다음 숫자로 갈 때마다 얼마씩 커지는지 살펴봐.",
    win: "띠링! 오븐에 따뜻한 예열 불빛이 켜졌어."
  },
  {
    place: "시럽 바구니", tag: "조건 추리", icon: "syrup", title: "크림 요정의 비밀 시럽",
    story: "바구니에 딸기·초코·바닐라 시럽 병이 있어. 비밀 시럽은 초코가 아니야. 바닐라는 제일 작은 병에 있고, 비밀 시럽은 제일 큰 병에 들어 있어.",
    clues: ["비밀 시럽은 초코가 아니야.", "바닐라는 제일 작은 병이야.", "비밀 시럽은 제일 큰 병에 있어."],
    clueStyle: "lines",
    question: "제일 큰 병에 들어 있는 비밀 시럽은 무슨 맛일까?",
    answer: "🍓 딸기",
    options: ["🍓 딸기", "🍫 초코", "🍦 바닐라"],
    hint: "조건을 하나씩 읽고, 절대 될 수 없는 맛부터 지워 봐.",
    win: "빙고! 향긋한 비밀 딸기 시럽을 찾아냈어."
  },
  {
    place: "거울 레시피", tag: "거꾸로 암호", icon: "mirror", title: "거울에 비친 재료 이름",
    story: "장난꾸러기 크림 요정이 거울에 비친 모습 그대로 재료 이름을 적어 놨어! 반대로 뒤집어 읽으면 진짜 재료가 나온대.",
    clues: ["림크생"],
    clueStyle: "mirror",
    question: "거울 글자 ‘림크생’의 진짜 재료 이름은 뭐야?",
    answer: ["생크림"],
    hint: "오른쪽 끝 글자부터 왼쪽 방향으로 거꾸로 한 글자씩 읽어 봐.",
    win: "맞아, 폭신폭신한 생크림! 냉장고 문이 활짝 열렸어."
  },
  {
    place: "타이머 시계", tag: "시간 추리", icon: "clock", title: "케이크 완성 시각",
    story: "오후 2시에 케이크를 굽기 시작했어. 오븐에서 1시간 동안 굽고, 꺼내서 2시간 동안 식힌 뒤에 바로 완성할 거야.",
    question: "케이크는 오후 몇 시에 완성될까?",
    answer: 5, unit: "시",
    hint: "굽는 시간과 식히는 시간을 먼저 합친 다음, 시작 시각에서 그만큼 뒤로 가 봐.",
    win: "딱 5시에 맞춰 타이머가 고정됐어! 이제 태울 걱정 없어."
  },
  {
    place: "장식 상자", tag: "기호 비밀번호", icon: "cipher", title: "과일 기호 자물쇠",
    story: "케이크 장식이 든 보물 상자에 그림 자물쇠가 걸려 있어. 아래 숫자 표를 보고 세 모양에 맞는 3자리 번호를 알아내자!",
    clues: ["🍓 = 4", "🍒 = 3", "🍫 = 6"],
    clueStyle: "key",
    pattern: ["🍓", "🍫", "🍒"],
    question: "표의 숫자를 보고 3자리 비밀번호를 입력해 줘!",
    answer: 463,
    hint: "세 모양을 왼쪽부터 하나씩 숫자 표와 짝지어 나란히 적어 봐.",
    win: "딸깍! 반짝이는 스프링클과 초콜릿 장식이 가득 나왔어."
  },
  {
    place: "영어 레시피북 ①", tag: "영어 단어", icon: "milk", title: "외국 파티쉐의 메모",
    story: "유명한 외국 파티쉐가 반죽 비법을 영어로 보내줬어. 부드러운 반죽을 만들려면 ‘우유’를 넣어야 한대!",
    question: "‘우유’에 맞는 영어 단어는 뭐야?",
    answer: "milk",
    options: ["mint", "milk", "mist"],
    pronounce: "milk",
    hint: "세 단어 모두 ‘mi-’로 시작하지만 끝 글자가 달라. 끝소리를 천천히 떠올려 봐.",
    win: "신선한 우유 한 컵 추가! 영어 발음도 한 번 따라 말해 볼래?"
  },
  {
    place: "마카롱 진열대", tag: "묶음 덧셈", icon: "macaron", title: "마카롱 선물 상자",
    story: "축제 손님에게 나눠 줄 마카롱을 포장했어. 상자 1개에 마카롱이 3개씩 들어 있고, 유주가 상자 4개를 준비했어.",
    question: "상자 4개에 들어 있는 마카롱은 모두 몇 개일까?",
    answer: 12, unit: "개",
    hint: "상자 4개를 머릿속에 그리고, 한 상자마다 3씩 차례대로 더해 봐.",
    win: "마카롱 12개 포장 끝! 알록달록 정말 예쁘다."
  },
  {
    place: "과일 저울", tag: "순서 추리", icon: "scale", title: "제일 가벼운 토핑 찾기",
    story: "케이크 맨 위에 올릴 제일 가벼운 과일을 골라야 해. 저울 메모를 잘 읽어 보고 어느 과일이 가장 가벼운지 맞혀 봐!",
    clues: ["사과는 귤보다 무거워.", "수박은 사과보다 무거워."],
    clueStyle: "lines",
    question: "세 과일 중에서 제일 가벼운 과일은 뭐야?",
    answer: "🍊 귤",
    options: ["🍉 수박", "🍎 사과", "🍊 귤"],
    hint: "무거운 과일부터 가벼운 과일 순서로 세 과일을 한 줄로 세워 봐.",
    win: "케이크가 무너지지 않게 상큼한 귤을 맨 위에 올릴 수 있겠어!"
  },
  {
    place: "비밀 저울", tag: "기호 방정식", icon: "lemon", title: "레몬 무게 맞히기",
    story: "비밀 레시피 카드에 과일 그림 덧셈이 적혀 있어. 첫 번째 식부터 차근차근 풀면 레몬의 숫자를 알아낼 수 있어!",
    clues: ["🍓 + 🍓 = 8", "🍓 + 🍋 = 11"],
    clueStyle: "lines",
    question: "그렇다면 🍋은 어떤 숫자일까?",
    answer: 7,
    hint: "먼저 똑같은 숫자 두 개를 더해 8이 되는 수를 찾고, 그 수를 두 번째 식에 넣어 봐.",
    win: "대단해! 레몬 숫자를 찾아내서 상큼한 시럽 비율이 완성됐어."
  },
  {
    place: "벽면 메모", tag: "초성 추리", icon: "oven", title: "찢어진 주방 메모",
    story: "주방 벽 메모가 찢어져서 자음만 남았어! 반죽을 넣고 따뜻하게 빵과 케이크를 구워 주는 주방 기계의 이름이야.",
    clues: ["ㅇ ㅂ"],
    clueStyle: "mirror",
    question: "초성 ‘ㅇ ㅂ’에 맞는 두 글자 주방 기계 이름은?",
    answer: ["오븐"],
    hint: "빵이나 쿠키를 굽는 두 글자 기계야. 앞 글자 ‘ㅇ’, 뒷 글자 ‘ㅂ’에 모음을 붙여 읽어 봐.",
    win: "맞아, 오븐! 이제 황금 오븐 열쇠가 거의 다 모였어."
  },
  {
    place: "영어 레시피북 ②", tag: "영어 단어", icon: "sweet", title: "케이크 상자 스티커",
    story: "완성된 케이크 상자에 붙일 영어 스티커를 골라야 해. ‘달콤한’이라는 뜻의 영어 단어를 찾아 줘!",
    question: "‘달콤한’에 맞는 영어 단어는 뭐야?",
    answer: "sweet",
    options: ["swim", "sweet", "swing"],
    pronounce: "sweet",
    hint: "세 단어 모두 ‘sw-’로 시작해. 맨 끝 글자를 보고 어떤 소리로 끝나는지 비교해 봐.",
    win: "달콤한 스티커 준비 완료! 영어 발음도 멋지게 들어 보자."
  },
  {
    place: "황금 오븐", tag: "최종 자물쇠", icon: "lock", title: "황금 오븐 3자리 비밀번호",
    story: "드디어 마지막 관문! 황금 오븐을 열려면 아래 세 줄의 단서를 풀어 3자리 비밀번호를 완성해야 해.",
    clues: ["첫째 자리: 3 + 4", "둘째 자리: 10 - 6", "셋째 자리: 🍓 + 🍓 = 10 일 때 🍓"],
    clueStyle: "lines",
    question: "세 숫자를 위에서 아래 순서대로 붙인 3자리 비밀번호는?",
    answer: 745,
    hint: "세 줄의 답을 각각 한 자리 숫자로 먼저 구한 뒤, 순서대로 나란히 적어 봐.",
    win: "철컥! 황금 오븐 자물쇠가 열렸어! 이제 오븐 문을 직접 열어 줘!"
  }
];

function canonical(value) {
  return String(value ?? "").normalize("NFKC").trim().toLowerCase().replace(/\s+/g, "");
}

function accepts(mission, value, override) {
  const answer = override ?? mission.answer;
  if (typeof mission.answer === "number") {
    let input = canonical(value);
    if (mission.unit && input.endsWith(mission.unit)) input = input.slice(0, -mission.unit.length);
    return /^\d{1,4}$/.test(input) && Number(input) === Number(answer);
  }
  return (Array.isArray(answer) ? answer : [answer]).some(word => canonical(word) === canonical(value));
}

if (typeof module === "object") module.exports = { PATISSIER_MISSIONS, accepts };
