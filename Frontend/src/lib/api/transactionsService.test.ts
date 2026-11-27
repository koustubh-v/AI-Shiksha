import { describe, expect, it, vi, beforeEach } from 'vitest';

const getMock = vi.fn();
vi.mock('@/lib/api', () => ({ default: { get: (...args: unknown[]) => getMock(...args) } }));

import { transactionsService } from './transactionsService';

describe('transactionsService', () => {
  beforeEach(() => vi.clearAllMocks());

  it('fetches current user transactions', async () => {
    getMock.mockResolvedValue({ data: [{ id: 'tx-1' }] });
    await expect(transactionsService.getMyTransactions()).resolves.toEqual([{ id: 'tx-1' }]);
    expect(getMock).toHaveBeenCalledWith('/transactions');
  });

  it('fetches transaction details by id', async () => {
    getMock.mockResolvedValue({ data: { id: 'tx-1', amount: 499 } });
    await expect(transactionsService.getTransactionById('tx-1')).resolves.toEqual({
      id: 'tx-1',
      amount: 499,
    });
    expect(getMock).toHaveBeenCalledWith('/transactions/tx-1');
  });
});
