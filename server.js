const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve frontend static files
app.use(express.static(__dirname));

let voterDatabase = [];

function loadDatabase() {
  console.log('Loading database from AC_157-Proddatur.csv...');
  const start = Date.now();
  const filePath = path.join(__dirname, 'AC_157-Proddatur.csv');
  
  if (!fs.existsSync(filePath)) {
    console.error(`Error: CSV file not found at ${filePath}`);
    process.exit(1);
  }

  let content = fs.readFileSync(filePath, 'utf16le');
  
  // Strip UTF-16 BOM if present
  if (content.startsWith('\uFEFF')) {
    content = content.slice(1);
  }

  const lines = content.split(/\r?\n/);
  console.log(`Read ${lines.length} raw lines from CSV.`);

  // Headers are in lines[0]
  // We parse starting from line 1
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

  const end = Date.now();
  console.log(`Database loaded. Parsed ${voterDatabase.length} records in ${((end - start) / 1000).toFixed(2)}s.`);
  console.log(`Memory usage: ${(process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2)} MB`);
}

// Search endpoint - name substring matching
app.get('/api/search', (req, res) => {
  const query = (req.query.name || '').trim().toLowerCase();
  
  if (!query) {
    return res.status(400).json({ error: 'Name query parameter is required' });
  }

  let totalMatches = 0;
  const results = [];
  
  for (let i = 0; i < voterDatabase.length; i++) {
    const voter = voterDatabase[i];
    
    // Check both English name and Telugu name (case-insensitive substring)
    const nameEng = voter.fullName.toLowerCase();
    const nameTel = voter.fullNameTel.toLowerCase();

    if (nameEng.includes(query) || nameTel.includes(query)) {
      totalMatches++;
      if (results.length < 100) {
        results.push(voter);
      }
    }
  }

  res.json({
    totalMatches: totalMatches,
    results: results
  });
});

// Stats endpoint
app.get('/api/stats', (req, res) => {
  res.json({
    totalRecords: voterDatabase.length,
    constituency: 'Proddatur / ప్రొద్దుటూరు (157)',
    district: 'Kadapa / కడప',
    state: 'Andhra Pradesh / ఆంధ్రప్రదేశ్'
  });
});

// Start the server and load data
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
  loadDatabase();
});
