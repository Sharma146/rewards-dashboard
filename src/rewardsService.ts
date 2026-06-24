import type { RewardOffer } from './rewardsData';

export interface RedeemResult {
  success: boolean;
  newBalance: number;
  message: string;
}

export async function redeemReward(
  id: number,
  currentBalance: number
): Promise<RedeemResult> {
  const reward = (await import('./rewardsData')).default.find(
    (offer: RewardOffer) => offer.id === id
  );

  if (!reward) {
    return {
      success: false,
      newBalance: currentBalance,
      message: 'Reward not found.',
    };
  }

  if (reward.points > currentBalance) {
    return {
      success: false,
      newBalance: currentBalance,
      message: 'Not enough points to redeem this reward.',
    };
  }

  return {
    success: true,
    newBalance: currentBalance - reward.points,
    message: 'Successfully redeemed reward.',
  };
}
