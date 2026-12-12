import { StaticData } from "./StaticData.js";

const data = new StaticData();
const code = "TTF2Y";
const program = data.programs[code];

const dist = data.subjectDistribution(code);
const sum = Object.values(dist).reduce((a, b) => a + b, 0);

const codes = program.courses.map(c => c.code);
const duplicateCodes = [...new Set(codes.filter((c, i) => codes.indexOf(c) !== i))];
const totalCredits = program.courses.reduce((a, c) => a + Number(c.credits), 0);
const noSubjectsCredits = program.courses
  .filter(c => c.mandatory !== false && !c.subjects.length)
  .reduce((a, c) => a + Number(c.credits), 0);

console.log({
  sum,
  courseCount: program.courses.length,
  totalCredits,
  noSubjectsCredits,
  duplicateCodes,
});
console.log(dist);