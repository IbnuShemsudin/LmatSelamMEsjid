/**
 * Financial and progress calculation helpers.
 * Never duplicates calculated figures in JSON; derives remaining balances
 * and percentages cleanly from source totals.
 */

export function calculateProgress(raised, goal) {
  const safeRaised = Number(raised) || 0;
  const safeGoal = Number(goal) || 0;

  if (safeGoal <= 0) {
    return {
      raised: Math.max(0, safeRaised),
      goal: 0,
      remaining: 0,
      excess: Math.max(0, safeRaised),
      percentage: 0,
      clampedPercentage: 0,
      exceedsGoal: false,
    };
  }

  const rawRemaining = safeGoal - safeRaised;
  const exceedsGoal = safeRaised > safeGoal;
  const percentage = (safeRaised / safeGoal) * 100;
  const clampedPercentage = Math.min(100, Math.max(0, percentage));

  return {
    raised: Math.max(0, safeRaised),
    goal: safeGoal,
    remaining: Math.max(0, rawRemaining),
    excess: exceedsGoal ? safeRaised - safeGoal : 0,
    percentage: Number(percentage.toFixed(1)),
    clampedPercentage: Number(clampedPercentage.toFixed(1)),
    exceedsGoal,
  };
}

export function calculateFinancialSummary(donationsTotal, expenses = [], projectItems = []) {
  const totalDonations = Number(donationsTotal) || 0;
  const totalActualExpenditure = expenses
    .filter((item) => item && item.status === 'actual')
    .reduce((sum, item) => sum + (Number(item.amount) || 0), 0);

  const totalEstimatedBudget = projectItems.reduce(
    (sum, item) => sum + (Number(item?.estimatedCost) || 0),
    0
  );

  const availableBalance = totalDonations - totalActualExpenditure;
  const remainingBudget = Math.max(0, totalEstimatedBudget - totalDonations);

  return {
    totalDonations,
    totalActualExpenditure,
    availableBalance,
    totalEstimatedBudget,
    remainingBudget,
  };
}
