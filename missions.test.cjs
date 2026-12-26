"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const { ESCAPE_THEMES: themes, accepts } = require("./dist/themes.js");

const EXPECTED = {
  patissier: ["딸기케이크", "11", "⭐ 별", "15", "🍓 딸기", "생크림", "5", "463", "milk", "12", "🍊 귤", "7", "오븐", "sweet", "745"],
  vet: ["앞발", "🐱 고양이", "파랑", "6", "2", "우유", "❤️ 하트", "붙여", "dog", "4", "12", "동물병원", "🐶 강아지", "cat", "473"],
  magic: ["간식 먹기", "빗자루", "꿀", "보라", "🌙 달", "13", "밝다", "2", "sun", "14", "주머니", "11", "295", "book", "738"],
  ocean: ["왼쪽", "분홍 조개", "헤엄쳐", "분홍", "🫧 물방울", "12", "돌고래", "🦈 상어", "fish", "노랑 해마", "12", "9", "진주", "sea", "862"],
};

test("all four themes provide 60 complete puzzles with non-spoiler hints and valid answers", () => {
  assert.equal(themes.length, 4);
  for (const theme of themes) {
    const expected = EXPECTED[theme.id];
    assert.ok(expected, `missing expected answers for theme ${theme.id}`);
    assert.equal(theme.missions.length, 15, `expected 15 puzzles in ${theme.id}`);
    assert.ok(fs.existsSync(path.join(__dirname, "dist", theme.cover)), `missing cover ${theme.cover}`);

    theme.missions.forEach((m, index) => {
      for (const field of ["place", "tag", "title", "story", "question", "hint", "win", "icon"]) {
        assert.ok(m[field], `missing ${field} on ${theme.id}#${index + 1}`);
      }
      assert.ok(accepts(m, expected[index]), `expected answer rejected on ${theme.id}#${index + 1}`);
      assert.ok(!accepts(m, "9999"), `wrong number rejected on ${theme.id}#${index + 1}`);
      assert.ok(!accepts(m, ""), `empty answer rejected on ${theme.id}#${index + 1}`);
      if (Array.isArray(m.options)) {
        assert.equal(new Set(m.options).size, m.options.length, `duplicate options on ${theme.id}#${index + 1}`);
        assert.ok(m.options.includes(m.answer), `answer not in options on ${theme.id}#${index + 1}`);
      }
      // Ensure hint never leaks the exact answer string
      const rawAns = Array.isArray(m.answer) ? m.answer[0] : String(m.answer);
      assert.equal(
        m.hint.toLowerCase().includes(rawAns.toLowerCase()),
        false,
        `hint leaked exact answer "${rawAns}" on ${theme.id}#${index + 1}: ${m.hint}`
      );
      if (typeof rawAns === "string" && rawAns.includes(" ")) {
        const stripped = rawAns.split(" ").slice(1).join("");
        assert.equal(
          m.hint.toLowerCase().includes(stripped.toLowerCase()),
          false,
          `hint leaked option label "${stripped}" on ${theme.id}#${index + 1}: ${m.hint}`
        );
      }
    });
  }
});

test("every mission icon and theme finale icon exists in game.js", () => {
  const gameSrc = fs.readFileSync(path.join(__dirname, "dist", "game.js"), "utf8");
  const iconKeys = new Set([...gameSrc.matchAll(/^\s{4}([a-zA-Z]+): '</gm)].map(m => m[1]));
  for (const theme of themes) {
    assert.ok(iconKeys.has(theme.finaleIcon), `missing finale icon "${theme.finaleIcon}" for ${theme.id}`);
    for (const [idx, m] of theme.missions.entries()) {
      assert.ok(iconKeys.has(m.icon), `missing icon "${m.icon}" on ${theme.id}#${idx + 1}`);
    }
  }
});

test("accepts flexible spacing, Korean units, and case-insensitive English across themes", () => {
  assert.ok(accepts(themes[0].missions[0], "딸기 케이크"));
  assert.ok(accepts(themes[0].missions[14], "7 4 5"));
  assert.ok(accepts(themes[1].missions[3], "6개"));
  assert.ok(accepts(themes[1].missions[8], " DOG "));
  assert.ok(accepts(themes[1].missions[11], "동물 병원"));
  assert.ok(accepts(themes[2].missions[5], "13통"));
  assert.ok(accepts(themes[2].missions[13], "BOOK"));
  assert.ok(accepts(themes[3].missions[6], " 돌고래 "));
  assert.ok(accepts(themes[3].missions[12], "진주"));
  assert.ok(accepts(themes[3].missions[14], "8 6 2"));
});
