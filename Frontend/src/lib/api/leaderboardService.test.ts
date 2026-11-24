import { describe, expect, it, vi, beforeEach } from 'vitest';

const getMock = vi.fn();
vi.mock('@/lib/api', () => ({ default: { get: (...args: unknown[]) => getMock(...args) } }));

import { leaderboardService } from './leaderboardService';

describe('leaderboardService', () => {
  beforeEach(() => vi.clearAllMocks());

  it('fetches leaderboard entries', async () => {
    getMock.mockResolvedValue({ data: [{ id: 'u-1', rank: 1 }] });
    await expect(leaderboardService.getLeaderboard()).resolves.toEqual([{ id: 'u-1', rank: 1 }]);
    expect(getMock).toHaveBeenCalled();
  });

  it('fetches current user rank', async () => {
    getMock.mockResolvedValue({ data: { rank: 3, xp: 420 } });
    await expect(leaderboardService.getMyRank()).resolves.toEqual({ rank: 3, xp: 420 });
    expect(getMock).toHaveBeenCalledWith('/leaderboard/my-rank');
  });
});
