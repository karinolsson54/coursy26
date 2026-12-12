'use strict';
import {readFileSync} from "fs";

const loadJSON = fileName =>
  JSON.parse(readFileSync(new URL(`./data/${fileName}`, import.meta.url), "utf8"));

function StaticData() {
  this.studyData = {
    courses: loadJSON("all_courses.json"),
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
  let totalCredits = 0;
  let optionalCredits = 0;

  for (const course of program.courses) {
    totalCredits += course.credits;

    //Handle optional courses to not include in the subject distribution
    if (course.mandatory === false) {
      creditsPerSubject["Optional"] = (creditsPerSubject["Optional"] || 0) + course.credits;
      continue;
    }
    if (!course.subjects.length) continue;
    
    const creditsDivider = course.credits / course.subjects.length;
    for (const subject of course.subjects) {
      creditsPerSubject[subject] = (creditsPerSubject[subject] || 0) + creditsDivider;
    }
  }
  const distribution = {};
  for (const subject in creditsPerSubject) {
    const credits = creditsPerSubject[subject];
    distribution[subject] = credits / totalCredits;
    if (!creditsPerSubject[subject]) {
      creditsPerSubject[subject] = 0;
    }
  }
  return distribution;
};
export { StaticData };