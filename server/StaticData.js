'use strict';
import {readFileSync} from "fs";

const loadJSON = fileName =>
  JSON.parse(readFileSync(new URL(`./data/${fileName}`, import.meta.url), "utf8"));

function StaticData() {
  this.studyData = {
    courses: loadJSON("all_courses.json"),
    programLinks: {
      en: loadJSON("program_links_en.json"),
      sv: loadJSON("program_links_sv.json")
    },
    programNames: {
      en: loadJSON("program_names_en.json"),
      sv: loadJSON("program_names_sv.json")
    },
    courseNames: {
      en: loadJSON("course_names_en.json"),
      sv: loadJSON("course_names_sv.json")
    },
    classificationsProfiles_en: loadJSON("classifications-profiles_en.json"),
    subjects_sv: loadJSON("general_subject.json")
  }; 

  this.programs = this.buildPrograms();
}

StaticData.prototype.getUILabels = function (lang) {
  if (!["en", "sv"].some(el => el === lang))
    lang = "en";
  return loadJSON(`labels-${lang}.json`);
}

StaticData.prototype.getRandomCourseQuestion = function (lang) {
  if (!["en", "sv"].some(el => el === lang))
    lang = "en";

  const courses = this.studyData.courses;
  const courseNames = this.studyData.courseNames[lang];
  const programNames = this.studyData.programNames[lang];

  // Choose a random course from all_courses.json
  const courseIds = Object.keys(courses);
  const courseIndex = Math.floor(Math.random() * courseIds.length);
  const courseId = courseIds[courseIndex];
  const course = courses[courseId];
  const courseName = courseNames[courseId]?.[0] || courseId;

  // Get the names of programs that include this course.
  const includedProgramNames = [];
  for (const entry of course.in_programs || []) {
    const programName = programNames[entry.program]?.[0] || entry.program;
    if (!includedProgramNames.includes(programName)) {
      includedProgramNames.push(programName);
    }
  }

  // this should never happen but just to be safe
  if (includedProgramNames.length === 0) {
    throw new Error(`${courseId} is not in any program!`);
  }

  // Randomly choose one included program as the correct answer.
  const correctProgramIndex = Math.floor(Math.random() * includedProgramNames.length);
  const correctProgramName = includedProgramNames[correctProgramIndex];

  // Gather program names from the dictionary for possible wrong answers.
  const allProgramNames = [];
  for (const programId of Object.keys(programNames)) {
    const programName = programNames[programId]?.[0] || programId;
    if (!allProgramNames.includes(programName)) {
      allProgramNames.push(programName);
    }
  }
  // Filter out the included program names to get wrong options.
  const wrongNames = allProgramNames.filter(
    name => !includedProgramNames.includes(name)
  );


  // Pick three wrong answers, then place the correct answer at a random position.
  const answers = [];
  for (let i = 0; i < 3; i++) {
    const wrongAnswerIndex = Math.floor(Math.random() * wrongNames.length);
    const wrongAnswer = wrongNames.splice(wrongAnswerIndex, 1)[0];
    answers.push(wrongAnswer);
  }

  const correctAnswerPosition = Math.floor(Math.random() * (answers.length + 1));
  answers.splice(correctAnswerPosition, 0, correctProgramName);

  return {
    q: lang === "sv"
      ? `Vilket program innehåller kursen ${courseName}?`
      : `Which program includes the course ${courseName}?`,
    a: answers
  };
};
var allPrograms = [];

// Build a list of programs with their courses and classifications.
StaticData.prototype.buildPrograms = function () {
  const programs = {};
  const courses = this.studyData.courses;
  
  for (const courseCode in courses) {
    if (!courses[courseCode]) continue;
    const course = courses[courseCode];
    const subjects = [];
    for (const classification of course.classifications || []) {
        const subjectName = classification.replace(/\s+[A-Z]\d[A-Z]$/, "");
        const mappedSubjects = this.studyData.subjects_sv[subjectName] || [];

        for (const subject of mappedSubjects) {
          subjects.push(subject);
        }
      }

    for (const p of course.in_programs || []) {
      if (p["semester-period"] && p["semester-period"].some(function (semesterPeriod) {
      return semesterPeriod.semester < 7;
      })) {
        if (!programs[p.program]) {
          programs[p.program] = { code: p.program, courses: [] };
        }

        programs[p.program].courses.push({
          code: courseCode,
          credits: course.credits,
          classifications: course.classifications || [],
          subjects: subjects,
          mandatory: p.mandatory
        });
      }
    }

  }
  this.allPrograms = Object.values(programs);
  return programs;
};

StaticData.prototype.subjectDistribution = function (programCode) {
  const program = this.programs[programCode];
  if (!program) return {};

  const creditsPerSubject = {};
  let mandatoryCredits = 0;

  for (const course of program.courses) {
    if (course.mandatory === false) continue;

    const credits = Number(course.credits);
    mandatoryCredits += credits;

    const subjects = [...new Set(course.subjects)];

    const creditsPerSubjectShare = credits / subjects.length;
    for (const subject of subjects) {
      creditsPerSubject[subject] = (creditsPerSubject[subject] || 0) + creditsPerSubjectShare;
    }
  }

  const optionalCredits = 180 - mandatoryCredits;
  creditsPerSubject.Optional = optionalCredits;

  const distribution = {};
  for (const subject in creditsPerSubject) {
    distribution[subject] = creditsPerSubject[subject] / 180;
  }
  return distribution;
};

StaticData.prototype.getTopProgramMatches = function (userDistribution) {
  function normalize(distribution) {
    if (!distribution || typeof distribution !== "object") {return null;}

  const normalized = {};
  let total = 0;

  for (const subject in distribution) {
    const share = distribution[subject];

    if (subject !== "Optional" && Number.isFinite(share) && share >= 0) {
      normalized[subject] = share;
      total += share;
    }
  }

  if (total === 0) {
    return null;
  }

  for (const subject in normalized) {
    normalized[subject] = normalized[subject] / total;
  }

  return normalized;
}

const user = normalize(userDistribution);

if (!user) {
  return [];
}

const selectedSubjects = Object.keys(user);
const matches = [];
const programs = Object.values(this.programs);

for (const program of programs) {
  const programDistribution = this.subjectDistribution(program.code);
  const normalizedProgram = normalize(programDistribution);

  if (!normalizedProgram) {
    continue;
  }

  const allSubjects = new Set([...Object.keys(user), ...Object.keys(normalizedProgram)]);

  let distance = 0;

  for (const subject of allSubjects) {
    const userShare = user[subject] || 0;
    const programShare = normalizedProgram[subject] || 0;
    distance += Math.abs(userShare - programShare);
  }

  const programName = {
    sv: this.studyData.programNames.sv[program.code]?.[0] || program.code,
    en: this.studyData.programNames.en[program.code]?.[0] || program.code
  };

  matches.push({
    programCode: program.code,
    programName: programName,
    programUrl: {
      sv: this.studyData.programLinks.sv[program.code] || null,
      en: this.studyData.programLinks.en[program.code] || null
    },
    score: Math.max(0, 1 - distance / 2),
    distribution: normalizedProgram
  });
}

matches.sort(function (a, b) {
  return b.score - a.score;
});

return matches.slice(0, 3);
}

export { StaticData };