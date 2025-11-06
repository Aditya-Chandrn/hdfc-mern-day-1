console.log("------ T1 -------");
const probes = [
  ["2" + 3], // "23", string
  ["2" - 3], // -1, number
  [Boolean(0)], // false, boolean
  [Boolean("0")], // true, boolean
  [Number(true)], // 1, number
  [5 + true], // 6, number
  [typeof null], // "object", string
  [Number("  ")], // 0, number
  [0 / 0], // NaN, number
  [typeof []], // "object", string
];

console.log("\n\n------ T2 -------");
const rawNames = ["Avi", "", "  Zee ", "  ", "Mia", "\t", "  Sam"];
const clean = [];
let skipped = 0;

for (const s of rawNames) {
  if (s.trim()) clean.push(s.trim());
  else skipped++;
}

console.log({ clean, skipped });
// Expect: { clean: ["Avi","Zee","Mia","Sam"], skipped: 3 }

console.log("\n\n------ T3 -------");
const scores = [8, 9, 6, 10, 7];

let total = scores[0],
  maxScore = scores[0];

for (let n of scores.slice(1)) {
  total += n;
  maxScore = n > maxScore ? n : maxScore;
}

console.log({ total, avg: total / scores.length, maxScore });
// Expect: { total: 40, avg: 8, maxScore: 10 }

console.log("\n\n------ T4 -------");
i = 0;
const data = [5, 0, 3, -1, 7, 7];

let t4Result = "CLEAN";
for (i in data) {
  if (data[i] < 0) {
    t4Result = { badIndex: i, badValue: data[i] };
    break;
  }
}

console.log(t4Result);

// Expect: { badIndex: 3, badValue: -1 }

console.log("\n\n------ T5 -------");
const coins = [1, 2, 5, 2, 1, 1, 5, 2, 3]; // 3 is invalid
let result = {
  valid: true,
  count: 0,
  total: 0,
  ones: 0,
  twos: 0,
  fives: 0,
  firstInvalid: null,
};

for (const i of coins) {
  if (i === 1) result.ones++;
  else if (i === 2) result.twos++;
  else if (i === 5) result.fives++;
  else {
    if (result.valid) {
      result.valid = false;
      result.firstInvalid = i;
    }
  }
}

console.log(result);
// Expect: valid:false, firstInvalid:3, ones:3, twos:3, fives:2

console.log("\n\n------ T6 -------");
const dayNum = 6;
let dayType = "Invalid";

if (dayNum >= 1 && dayNum <= 7)
  dayType = [6, 7].includes(dayNum) ? "Weekend" : "Weekday";

console.log(dayType);
// Expect: "Weekend" when 6 or 7
