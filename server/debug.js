import { StaticData } from "./StaticData.js";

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
