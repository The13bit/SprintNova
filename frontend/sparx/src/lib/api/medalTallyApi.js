import { supabase } from '../supabase';

/**
 * Fetch all winners with related data
 * @param {object} filters - Filter options (academic_year_id, branch_id, etc.)
 * @returns {Promise<array>} - Winners with related data
 */
export const fetchWinnersWithRelations = async (filters = {}) => {
  try {
    let query = supabase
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
      `);

    // Apply filters
    if (filters.academic_year_id) {
      query = query.eq('academic_year_id', filters.academic_year_id);
    }

    if (filters.branch_id) {
      query = query.eq('branch_id', filters.branch_id);
    }

    const { data, error } = await query;

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching winners with relations:', error);
    return [];
  }
};

/**
 * Calculate medals per position (1st = 3, 2nd = 2, 3rd = 1)
 * @param {number} place - Winning place
 * @returns {number} - Medal points
 */
export const calculateMedalPoints = (place) => {
  switch (place) {
    case 1:
      return 3; // Gold
    case 2:
      return 2; // Silver
    case 3:
      return 1; // Bronze
    default:
      return 0;
  }
};

/**
 * Calculate medal tally for classes (branches)
 * @param {array} winners - Array of winner records
 * @returns {object} - Medal tally by branch
 */
export const calculateMedalTally = (winners) => {
  const medalTally = {};

  winners.forEach((winner) => {
    const branchId = winner.branch_id;
    const branchName = winner.branches?.name || 'Unknown';

    if (!medalTally[branchId]) {
      medalTally[branchId] = {
        id: branchId,
        name: branchName,
        gold: 0,
        silver: 0,
        bronze: 0,
        totalPoints: 0,
        eventCount: 0,
      };
    }

    const points = calculateMedalPoints(winner.place);

    if (winner.place === 1) {
      medalTally[branchId].gold += 1;
    } else if (winner.place === 2) {
      medalTally[branchId].silver += 1;
    } else if (winner.place === 3) {
      medalTally[branchId].bronze += 1;
    }

    medalTally[branchId].totalPoints += points;
    medalTally[branchId].eventCount += 1;
  });

  return Object.values(medalTally).sort((a, b) => b.totalPoints - a.totalPoints);
};

/**
 * Calculate department standings from medal tally
 * @param {array} medalTally - Medal tally for branches
 * @returns {array} - Sorted department standings
 */
export const calculateDepartmentStandings = (medalTally) => {
  return medalTally.map((branch, index) => ({
    ...branch,
    rank: index + 1,
  }));
};

/**
 * Get top classes and departments for leaderboard
 * @param {array} medalTally - Medal tally for branches
 * @param {number} limit - Number of top entries to return
 * @returns {object} - Top classes and departments
 */
export const getTopLeaderboard = (medalTally, limit = 5) => {
  const sorted = [...medalTally].sort((a, b) => b.totalPoints - a.totalPoints);

  return {
    topClasses: sorted.slice(0, limit).map((item, index) => ({
      rank: index + 1,
      name: item.name,
      totalPoints: item.totalPoints,
      gold: item.gold,
      silver: item.silver,
      bronze: item.bronze,
    })),
    topDepartments: sorted.slice(0, limit).map((item, index) => ({
      rank: index + 1,
      name: item.name,
      totalPoints: item.totalPoints,
      medals: item.gold + item.silver + item.bronze,
    })),
  };
};

/**
 * Calculate medal statistics
 * @param {array} medalTally - Medal tally for branches
 * @returns {object} - Statistics
 */
export const calculateMedalStats = (medalTally) => {
  return {
    totalGold: medalTally.reduce((sum, item) => sum + item.gold, 0),
    totalSilver: medalTally.reduce((sum, item) => sum + item.silver, 0),
    totalBronze: medalTally.reduce((sum, item) => sum + item.bronze, 0),
    totalParticipants: medalTally.length,
    totalMedals: medalTally.reduce((sum, item) => sum + item.gold + item.silver + item.bronze, 0),
  };
};

/**
 * Fetch and process complete medal tally data
 * @param {object} filters - Filter options
 * @returns {Promise<object>} - Complete medal data with tally, standings, and leaderboard
 */
export const fetchMedalTallyData = async (filters = {}) => {
  try {
    const winners = await fetchWinnersWithRelations(filters);
    const medalTally = calculateMedalTally(winners);
    const standings = calculateDepartmentStandings(medalTally);
    const leaderboard = getTopLeaderboard(medalTally);
    const stats = calculateMedalStats(medalTally);

    return {
      winners,
      medalTally,
      standings,
      leaderboard,
      stats,
    };
  } catch (error) {
    console.error('Error fetching medal tally data:', error);
    return {
      winners: [],
      medalTally: [],
      standings: [],
      leaderboard: { topClasses: [], topDepartments: [] },
      stats: {
        totalGold: 0,
        totalSilver: 0,
        totalBronze: 0,
        totalParticipants: 0,
        totalMedals: 0,
      },
    };
  }
};
