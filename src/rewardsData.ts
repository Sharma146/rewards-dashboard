export interface RewardOffer {
  id: number;
  title: string;
  description: string;
  points: number;
  redeemed?: boolean;
}

const rewardsData: RewardOffer[] = [
  {
    id: 1,
    title: 'Free Coffee',
    description: 'Redeem for a free coffee at partner stores.',
    points: 450,
  },
  {
    id: 2,
    title: 'Movie Ticket',
    description: 'Use your points for one movie ticket.',
    points: 700,
  },
  {
    id: 3,
    title: 'Gift Card',
    description: 'Redeem for a $20 digital gift card.',
    points: 1200,
  },
];

export default rewardsData;
