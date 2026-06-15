/**
 * Mock Voter Database for Matdar-Abhilekh
 * Contains simulated records representing voter profiles across India.
 * Each profile contains voterId (EPIC), constituency, name, dob, registration details,
 * and a list of historical election activities.
 */

const voterDatabase = [
  {
    voterId: "EPIC123456",
    constituency: "New Delhi",
    fullName: "Aarav Sharma",
    dob: "1990-08-15",
    registrationDate: "2010-05-12",
    age: 36,
    gender: "Male",
    pollingStation: "R.K. Puram Government School, Booth 14-A",
    district: "New Delhi",
    state: "Delhi",
    democracyScore: 100,
    history: [
      { election: "General Elections 2024 (Lok Sabha)", date: "May 25, 2024", type: "National", status: "Voted", details: "Voted in Phase 6 of general elections." },
      { election: "Delhi Assembly Elections 2020", date: "February 8, 2020", type: "State", status: "Voted", details: "Voted in constituency No. 40 (New Delhi)." },
      { election: "Municipal Corporation of Delhi 2022", date: "December 4, 2022", type: "Local", status: "Voted", details: "Voted in local ward election." },
      { election: "General Elections 2019 (Lok Sabha)", date: "May 12, 2019", type: "National", status: "Voted", details: "Voted in general elections." },
      { election: "Delhi Assembly Elections 2015", date: "February 7, 2015", type: "State", status: "Voted", details: "First assembly vote cast." }
    ]
  },
  {
    voterId: "EPIC987654",
    constituency: "Mumbai South",
    fullName: "Priya Patel",
    dob: "1995-12-01",
    registrationDate: "2014-02-20",
    age: 30,
    gender: "Female",
    pollingStation: "Colaba Municipal Primary School, Room No. 2",
    district: "Mumbai",
    state: "Maharashtra",
    democracyScore: 80,
    history: [
      { election: "General Elections 2024 (Lok Sabha)", date: "May 20, 2024", type: "National", status: "Voted", details: "Voted in Phase 5 of Lok Sabha elections." },
      { election: "Maharashtra Assembly Elections 2019", date: "October 21, 2019", type: "State", status: "Absent", details: "Absent due to travel out of state." },
      { election: "Brihanmumbai Municipal Corporation 2022", date: "February 17, 2022", type: "Local", status: "Voted", details: "Voted in local ward election." },
      { election: "General Elections 2019 (Lok Sabha)", date: "April 29, 2019", type: "National", status: "Voted", details: "Voted in general elections." },
      { election: "Maharashtra Assembly Elections 2014", date: "October 15, 2014", type: "State", status: "Voted", details: "First assembly vote cast." }
    ]
  },
  {
    voterId: "EPIC555333",
    constituency: "Bengaluru Central",
    fullName: "Rahul Nair",
    dob: "1988-04-10",
    registrationDate: "2008-09-14",
    age: 38,
    gender: "Male",
    pollingStation: "Indiranagar Government High School, Booth 5",
    district: "Bengaluru",
    state: "Karnataka",
    democracyScore: 60,
    history: [
      { election: "General Elections 2024 (Lok Sabha)", date: "April 26, 2024", type: "National", status: "Absent", details: "Did not cast vote in General Elections." },
      { election: "Karnataka Assembly Elections 2023", date: "May 10, 2023", type: "State", status: "Voted", details: "Voted in state legislative elections." },
      { election: "Bruhat Bengaluru Mahanagara Palike 2020", date: "November 23, 2020", type: "Local", status: "Voted", details: "Voted in Bengaluru municipal elections." },
      { election: "General Elections 2019 (Lok Sabha)", date: "April 18, 2019", type: "National", status: "Absent", details: "No vote recorded in General Elections." },
      { election: "Karnataka Assembly Elections 2018", date: "May 12, 2018", type: "State", status: "Voted", details: "Voted in state legislative elections." }
    ]
  },
  {
    voterId: "EPIC444888",
    constituency: "Kolkata Uttar",
    fullName: "Ananya Chatterjee",
    dob: "2002-01-26",
    registrationDate: "2020-03-15",
    age: 24,
    gender: "Female",
    pollingStation: "Shyambazar Girls High School, Hall A",
    district: "Kolkata",
    state: "West Bengal",
    democracyScore: 100,
    history: [
      { election: "General Elections 2024 (Lok Sabha)", date: "June 1, 2024", type: "National", status: "Voted", details: "Voted in Phase 7 of Lok Sabha elections." },
      { election: "West Bengal Assembly Elections 2021", date: "April 29, 2021", type: "State", status: "Voted", details: "Voted in state legislative assembly elections." },
      { election: "Kolkata Municipal Corporation 2021", date: "December 19, 2021", type: "Local", status: "Voted", details: "Voted in Kolkata municipal elections." }
    ]
  }
];

/**
 * Searches for a voter using the 4 mandatory details.
 * Performs a case-insensitive check and matches dates exactly.
 * 
 * @param {string} voterId 
 * @param {string} constituency 
 * @param {string} fullName 
 * @param {string} dob 
 * @returns {Object|null} Matching voter or null
 */
function findVoter(voterId, constituency, fullName, dob) {
  // Standardize values
  const cleanId = voterId.trim().toUpperCase();
  const cleanConst = constituency.trim().toLowerCase();
  const cleanName = fullName.trim().toLowerCase();
  const cleanDob = dob.trim(); // Format: YYYY-MM-DD

  return voterDatabase.find(voter => {
    return voter.voterId.toUpperCase() === cleanId &&
           voter.constituency.toLowerCase() === cleanConst &&
           voter.fullName.toLowerCase() === cleanName &&
           voter.dob === cleanDob;
  }) || null;
}

// Export for app.js if running in appropriate environments
if (typeof module !== "undefined" && module.exports) {
  module.exports = { voterDatabase, findVoter };
}
