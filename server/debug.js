import { StaticData } from "./StaticData.js";

<<<<<<< HEAD
const DEFAULT_PROGRAM_CODE = "TIE2Y";

function getProgramReport(programCode = DEFAULT_PROGRAM_CODE) {
  const data = new StaticData();
  const programName = data.studyData.programNames.sv[programCode]?.[0];
  const courses = Object.entries(data.studyData.courses)
    .map(([code, course]) => {
      const programEntry = (course.in_programs || []).find(
        entry => entry.program === programCode
      );
      if (!programEntry) return null;

      const semesters = [...new Set(
        (programEntry["semester-period"] || [])
          .map(period => period.semester)
          .filter(semester => semester < 7)
      )].sort((a, b) => a - b);
      if (semesters.length === 0) return null;

      const classifications = course.classifications || [];
      const subjects = [...new Set(classifications.flatMap(classification => {
        const subjectName = classification.replace(/\s+[A-Z]\d[A-Z]$/, "");
        return data.studyData.subjects_sv[subjectName] || [];
      }))];

      return {
        code,
        name: data.studyData.courseNames.sv[code]?.[0] || code,
        credits: course.credits,
        classifications,
        subjects,
        mandatory: programEntry.mandatory !== false,
        semesters
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.code.localeCompare(b.code));

  if (courses.length === 0) {
    throw new Error(`Hittade inga kurser för programkoden "${programCode}".`);
  }

  const creditsBySubject = {};
  let totalCredits = 0;
  let coursesWithoutCredits = 0;

  for (const course of courses) {
    const credits = Number(course.credits);
    if (course.credits === null || course.credits === undefined || !Number.isFinite(credits)) {
      coursesWithoutCredits++;
      continue;
    }

    totalCredits += credits;
    const subject = course.mandatory
      ? course.subjects.length ? course.subjects : ["Okategoriserade"]
      : ["Valbara"];
    const creditsPerSubject = credits / subject.length;

    for (const subjectName of subject) {
      creditsBySubject[subjectName] = (creditsBySubject[subjectName] || 0) + creditsPerSubject;
    }
  }

  const subjectDistribution = Object.entries(creditsBySubject)
    .map(([subject, credits]) => ({
      subject,
      credits,
      percentage: totalCredits ? credits / totalCredits * 100 : 0
    }))
    .sort((a, b) => b.credits - a.credits);

  return {
    programCode,
    programName: programName || programCode,
    courseCount: courses.length,
    totalCredits,
    coursesWithoutCredits,
    courses,
    subjectDistribution
  };
}

function printProgramReport(programCode) {
  const report = getProgramReport(programCode);
  console.log(`${report.programName} (${report.programCode})`);
  console.log(`Kurser: ${report.courseCount}`);
  console.log(`Totalt antal hp med angivna credits: ${report.totalCredits}`);
  console.log(`Kurser utan angivna credits: ${report.coursesWithoutCredits}`);

  console.log("\nKurser");
  console.table(report.courses.map(course => ({
    Kurskod: course.code,
    Kursnamn: course.name,
    hp: course.credits ?? "-",
    Klassifikationer: course.classifications.join(", ") || "-",
    Ämnen: course.subjects.join(", ") || "-",
    Typ: course.mandatory ? "Obligatorisk" : "Valbar",
    Läsperioder: course.semesters.join(", ") || "-"
  })));

  console.log("\nÄmnesfördelning");
  console.table(report.subjectDistribution.map(subject => ({
    Ämne: subject.subject,
    hp: subject.credits.toFixed(2),
    procent: `${subject.percentage.toFixed(1)}%`
  })));
}

const isExecutedDirectly = process.argv[1]
  && fileURLToPath(import.meta.url) === resolve(process.argv[1]);

if (isExecutedDirectly) {
  printProgramReport(process.argv[2] || DEFAULT_PROGRAM_CODE);
}

export { getProgramReport, printProgramReport };
=======
const data = new StaticData();
const programCode = "TMV2Y";

function showProgramDistribution(code) {
  const program = data.programs[code];
  if (!program) {
    console.error(`Hittar inget program med koden ${code}.`);
    return;
  }

  const programName = data.studyData.programNames.sv[code]?.[0] || code;
  const distribution = data.subjectDistribution(code);
  const rows = Object.entries(distribution).map(([subject, share]) => ({
    ämne: subject,
    procent: `${(share * 100).toFixed(2)}%`
  }));

  console.log(`Ämnesfördelning för ${programName} (${code})`);
  console.table(rows);
}

showProgramDistribution(programCode);
>>>>>>> Test-av-annan-uträkning
