import { supabase } from '../supabase';

/**
 * Fetch all main event years available in database
 * @returns {Promise<array>} - Array of main event years with counts
 */
export const fetchMainEventYears = async () => {
  try {
    let { data, error } = await supabase
      .from('main_events')
      .select('year')
      .order('year', { ascending: false })
      

    if (error) throw error;
     data=[...new Set(data.map(item => item.year))].map(year => ({ year }));
    // Get count of sub-events and winners for each year
    const enrichedYears = await Promise.all(
      (data || []).map(async (item) => {
        const { count: subEventCount } = await supabase
          .from('sub_events')
          .select('*', { count: 'exact' })
          .eq('main_event_id', (await supabase.from('main_events').select('id').eq('year', item.year)).data?.[0]?.id);

        return {
          ...item,
          subEventCount: subEventCount || 0,
        };
      })
    );

    return enrichedYears;
  } catch (error) {
    console.error('Error fetching main event years:', error);
    return [];
  }
};

/**
 * Fetch winners data for a specific main event year
 * @param {number} year - Main event year
 * @returns {Promise<array>} - Winners for that year with all relations
 */
export const fetchWinnersByMainEventYear = async (year) => {
  try {
    const { data, error } = await supabase
      .from('winners')
      .select(`
        id,
        place,
        winner_name,
        branch_id,
        academic_year_id,
        sub_event_id,
        sub_events(
          id,
          name,
          main_event_id,
          main_events(
            id,
            year,
            event_type_id,
            event_types(id, name)
          ),
          category_id,
          event_categories(id, name),
          phase_id,
          event_phases(id, name)
        ),
        branches(id, name),
        academic_years(id, code)
      `)
      .eq('sub_events.main_events.year', year);

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error(`Error fetching winners for year ${year}:`, error);
    return [];
  }
};

/**
 * Prepare export data in various formats
 * @param {array} winners - Winners data to export
 * @param {number} year - Main event year
 * @returns {object} - Data prepared for different export formats
 */
export const prepareExportData = (winners, year) => {
  // Calculate medal tally
  const medalTally = {};
  const eventDetails = [];

  winners.forEach((winner) => {
    const branchId = winner.branch_id;
    const branchName = winner.branches?.name || 'Unknown';
    const place = winner.place;

    if (!medalTally[branchId]) {
      medalTally[branchId] = {
        branchId,
        branchName,
        gold: 0,
        silver: 0,
        bronze: 0,
        totalPoints: 0,
        totalMedals: 0,
      };
    }

    // Calculate points
    let points = 0;
    if (place === 1) {
      medalTally[branchId].gold += 1;
      points = 3;
    } else if (place === 2) {
      medalTally[branchId].silver += 1;
      points = 2;
    } else if (place === 3) {
      medalTally[branchId].bronze += 1;
      points = 1;
    }

    medalTally[branchId].totalPoints += points;
    medalTally[branchId].totalMedals += 1;

    // Add event detail
    eventDetails.push({
      year,
      eventType: winner.sub_events?.main_events?.event_types?.name || '',
      eventCategory: winner.sub_events?.event_categories?.name || '',
      eventPhase: winner.sub_events?.event_phases?.name || '',
      subEventName: winner.sub_events?.name || '',
      place,
      winnerName: winner.winner_name,
      department: branchName,
      academicYear: winner.academic_years?.code || '',
    });
  });

  // Sort medal tally by points
  const sortedMedalTally = Object.values(medalTally).sort(
    (a, b) => b.totalPoints - a.totalPoints
  );

  return {
    year,
    medalTally: sortedMedalTally,
    eventDetails,
    summary: {
      totalEvents: eventDetails.length,
      totalDepartments: sortedMedalTally.length,
      totalGold: sortedMedalTally.reduce((sum, item) => sum + item.gold, 0),
      totalSilver: sortedMedalTally.reduce((sum, item) => sum + item.silver, 0),
      totalBronze: sortedMedalTally.reduce((sum, item) => sum + item.bronze, 0),
    },
  };
};

/**
 * Convert data to CSV format
 * @param {object} exportData - Prepared export data
 * @returns {string} - CSV content
 */
export const convertToCSV = (exportData) => {
  const { year, medalTally, eventDetails, summary } = exportData;

  let csv = '';

  // Header
  csv += `MEDAL TALLY & STANDINGS REPORT - YEAR ${year}\n`;
  csv += `Generated: ${new Date().toLocaleString()}\n\n`;

  // Summary Section
  csv += 'SUMMARY\n';
  csv += `Total Events,${summary.totalEvents}\n`;
  csv += `Total Departments,${summary.totalDepartments}\n`;
  csv += `Total Gold Medals,${summary.totalGold}\n`;
  csv += `Total Silver Medals,${summary.totalSilver}\n`;
  csv += `Total Bronze Medals,${summary.totalBronze}\n\n`;

  // Medal Tally Section
  csv += 'MEDAL TALLY BY DEPARTMENT\n';
  csv += 'Rank,Department,Gold,Silver,Bronze,Total Medals,Points\n';
  medalTally.forEach((dept, index) => {
    csv += `${index + 1},${dept.branchName},${dept.gold},${dept.silver},${dept.bronze},${dept.totalMedals},${dept.totalPoints}\n`;
  });

  csv += '\n';

  // Event Details Section
  csv += 'DETAILED RESULTS\n';
  csv += 'Year,Event Type,Category,Phase,Sub-Event,Place,Winner,Department,Academic Year\n';
  eventDetails.forEach((event) => {
    csv += `${event.year},"${event.eventType}","${event.eventCategory}","${event.eventPhase}","${event.subEventName}",${event.place},"${event.winnerName}","${event.department}","${event.academicYear}"\n`;
  });

  return csv;
};

/**
 * Convert data to JSON format
 * @param {object} exportData - Prepared export data
 * @returns {string} - JSON content
 */
export const convertToJSON = (exportData) => {
  return JSON.stringify(
    {
      exportDate: new Date().toISOString(),
      ...exportData,
    },
    null,
    2
  );
};

/**
 * Convert data to HTML table format
 * @param {object} exportData - Prepared export data
 * @returns {string} - HTML content
 */
export const convertToHTML = (exportData) => {
  const { year, medalTally, eventDetails, summary } = exportData;

  let html = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Medal Tally Report - Year ${year}</title>
  <style>
    * {
      font-family: Arial, sans-serif;
      margin: 0;
      padding: 0;
    }
    body {
      background-color: #f5f5f5;
      padding: 20px;
    }
    .container {
      max-width: 1200px;
      margin: 0 auto;
      background-color: white;
      padding: 30px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    h1 {
      color: #1e293b;
      text-align: center;
      margin-bottom: 10px;
      font-size: 28px;
    }
    .subtitle {
      text-align: center;
      color: #64748b;
      margin-bottom: 30px;
      font-size: 14px;
    }
    .summary-section {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 15px;
      margin-bottom: 30px;
    }
    .summary-card {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 20px;
      border-radius: 8px;
      text-align: center;
    }
    .summary-card-value {
      font-size: 32px;
      font-weight: bold;
      margin-bottom: 5px;
    }
    .summary-card-label {
      font-size: 12px;
      opacity: 0.9;
    }
    h2 {
      color: #1e293b;
      margin-top: 30px;
      margin-bottom: 15px;
      border-bottom: 2px solid #e2e8f0;
      padding-bottom: 10px;
      font-size: 18px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 20px;
    }
    th {
      background-color: #1e293b;
      color: white;
      padding: 12px;
      text-align: left;
      font-weight: 600;
      font-size: 13px;
    }
    td {
      padding: 12px;
      border-bottom: 1px solid #e2e8f0;
      font-size: 13px;
    }
    tr:nth-child(even) {
      background-color: #f8fafc;
    }
    tr:hover {
      background-color: #f1f5f9;
    }
    .rank-1 { background-color: #fef3c7 !important; font-weight: bold; }
    .rank-2 { background-color: #e5e7eb !important; font-weight: bold; }
    .rank-3 { background-color: #fed7aa !important; font-weight: bold; }
    .gold { color: #d97706; font-weight: bold; }
    .silver { color: #6b7280; font-weight: bold; }
    .bronze { color: #b45309; font-weight: bold; }
    .footer {
      margin-top: 30px;
      text-align: center;
      color: #64748b;
      font-size: 12px;
      border-top: 1px solid #e2e8f0;
      padding-top: 15px;
    }
    @media print {
      body {
        padding: 0;
        background-color: white;
      }
      .container {
        box-shadow: none;
        padding: 0;
      }
    }
  </style>
</head>
<body>
  <div class="container">
    <h1>🏆 Medal Tally & Standings Report</h1>
    <div class="subtitle">Main Event Year ${year} | Generated: ${new Date().toLocaleString()}</div>
    
    <div class="summary-section">
      <div class="summary-card">
        <div class="summary-card-value">${summary.totalEvents}</div>
        <div class="summary-card-label">Total Events</div>
      </div>
      <div class="summary-card">
        <div class="summary-card-value">${summary.totalDepartments}</div>
        <div class="summary-card-label">Departments</div>
      </div>
      <div class="summary-card">
        <div class="summary-card-value">${summary.totalGold}</div>
        <div class="summary-card-label">Gold Medals</div>
      </div>
      <div class="summary-card">
        <div class="summary-card-value">${summary.totalSilver}</div>
        <div class="summary-card-label">Silver Medals</div>
      </div>
      <div class="summary-card">
        <div class="summary-card-value">${summary.totalBronze}</div>
        <div class="summary-card-label">Bronze Medals</div>
      </div>
    </div>

    <h2>Medal Tally by Department</h2>
    <table>
      <thead>
        <tr>
          <th>Rank</th>
          <th>Department</th>
          <th class="gold">🥇 Gold</th>
          <th class="silver">🥈 Silver</th>
          <th class="bronze">🥉 Bronze</th>
          <th>Total Medals</th>
          <th>Points</th>
        </tr>
      </thead>
      <tbody>
        ${medalTally.map((dept, index) => {
          let rankClass = '';
          if (index === 0) rankClass = 'rank-1';
          else if (index === 1) rankClass = 'rank-2';
          else if (index === 2) rankClass = 'rank-3';
          return `
        <tr${rankClass ? ` class="${rankClass}"` : ''}>
          <td>${index + 1}</td>
          <td>${dept.branchName}</td>
          <td class="gold">${dept.gold}</td>
          <td class="silver">${dept.silver}</td>
          <td class="bronze">${dept.bronze}</td>
          <td>${dept.totalMedals}</td>
          <td><strong>${dept.totalPoints}</strong></td>
        </tr>
        `;
        }).join('')}
      </tbody>
    </table>

    <h2>Detailed Results</h2>
    <table>
      <thead>
        <tr>
          <th>Event Type</th>
          <th>Category</th>
          <th>Phase</th>
          <th>Sub-Event</th>
          <th>Place</th>
          <th>Winner</th>
          <th>Department</th>
          <th>Academic Year</th>
        </tr>
      </thead>
      <tbody>
        ${eventDetails.map((event) => `
        <tr>
          <td>${event.eventType}</td>
          <td>${event.eventCategory}</td>
          <td>${event.eventPhase}</td>
          <td>${event.subEventName}</td>
          <td>${event.place}</td>
          <td>${event.winnerName}</td>
          <td>${event.department}</td>
          <td>${event.academicYear}</td>
        </tr>
        `).join('')}
      </tbody>
    </table>

    <div class="footer">
      <p>This report was generated on ${new Date().toLocaleString()}</p>
      <p>Medal Points: 🥇 Gold (3pts) • 🥈 Silver (2pts) • 🥉 Bronze (1pt)</p>
    </div>
  </div>
</body>
</html>
  `;

  return html;
};

/**
 * Trigger file download
 * @param {string} content - File content
 * @param {string} filename - Filename for download
 * @param {string} mimeType - MIME type of file
 */
export const downloadFile = (content, filename, mimeType = 'text/plain') => {
  const element = document.createElement('a');
  element.setAttribute('href', `data:${mimeType};charset=utf-8,${encodeURIComponent(content)}`);
  element.setAttribute('download', filename);
  element.style.display = 'none';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
};
