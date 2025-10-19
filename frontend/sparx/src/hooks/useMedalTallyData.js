import { useState, useCallback } from 'react';
import { fetchMedalTallyData } from '../lib/api/medalTallyApi';

/**
 * Hook to fetch and manage medal tally data
 * Manual refresh only - no automatic loading
 * @param {object} filters - Filter options (academic_year_id, branch_id, etc.)
 * @returns {object} - Medal tally data, loading state, error state, and manual refetch function
 */
export const useMedalTallyData = (filters = {}) => {
  const [data, setData] = useState({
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
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const refetch = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const medalData = await fetchMedalTallyData(filters);
      setData(medalData);
    } catch (err) {
      console.error('Error loading medal tally data:', err);
      setError(err.message || 'Failed to load medal tally data');
    } finally {
      setIsLoading(false);
    }
  }, [filters]);

  return {
    ...data,
    isLoading,
    error,
    refetch,
  };
};
