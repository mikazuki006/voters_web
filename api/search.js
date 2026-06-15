const fs = require('fs');
const path = require('path');

// Module-level cache — persists across warm invocations
let voterDatabase = null;

function loadDatabase() {
  if (voterDatabase) return voterDatabase;

  const filePath = path.join(__dirname, '..', 'AC_157-Proddatur.csv');
  let content = fs.readFileSync(filePath, 'utf16le');

  // Strip UTF-16 BOM
  if (content.startsWith('\uFEFF')) {
    content = content.slice(1);
  }

  const lines = content.split(/\r?\n/);
  voterDatabase = [];

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    if (!line || line.trim() === '') continue;

    const cols = line.split('\t');
    if (cols.length < 18) continue;

    voterDatabase.push({
      distNo: cols[0].trim(),
      district: cols[1].trim(),
      constituencyNo: cols[2].trim(),
      constituency: cols[3].trim(),
      partNo: cols[4].trim(),
      pollingStation: cols[5].trim(),
      slNoInPart: cols[6].trim(),
      houseNo: cols[7].trim(),
      sectionNo: cols[8].trim(),
      voterId: cols[9].trim(),
      gender: cols[10].trim(),
      age: parseInt(cols[11].trim(), 10) || 0,
      slNo: cols[12].trim(),
      fullName: cols[13].trim(),
      relationName: cols[14].trim(),
      relationType: cols[15].trim(),
      fullNameTel: cols[16].trim(),
      relationNameTel: cols[17].trim()
    });
  }

  return voterDatabase;
}

module.exports = (req, res) => {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET');

  const query = (req.query.name || '').trim().toLowerCase();

  if (!query) {
    return res.status(400).json({ error: 'Name query parameter is required' });
  }

  const db = loadDatabase();

  let totalMatches = 0;
  const results = [];

  for (let i = 0; i < db.length; i++) {
    const voter = db[i];
    const nameEng = voter.fullName.toLowerCase();
    const nameTel = voter.fullNameTel.toLowerCase();

    if (nameEng.includes(query) || nameTel.includes(query)) {
      totalMatches++;
      if (results.length < 100) {
        results.push(voter);
      }
    }
  }

  res.status(200).json({ totalMatches, results });
};
