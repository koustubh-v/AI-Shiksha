import { describe, expect, it, vi, beforeEach } from 'vitest';

const getMock = vi.fn();
const putMock = vi.fn();
vi.mock('../api', () => ({
  default: {
    get: (...args: unknown[]) => getMock(...args),
    put: (...args: unknown[]) => putMock(...args),
  },
}));

import { razorpayService } from './razorpayService';

describe('razorpayService', () => {
  beforeEach(() => vi.clearAllMocks());

  it('fetches razorpay settings', async () => {
    getMock.mockResolvedValue({ data: { enabled: true } });
    await expect(razorpayService.getSettings()).resolves.toEqual({ enabled: true });
    expect(getMock).toHaveBeenCalledWith('/payments/razorpay/settings');
  });

  it('updates razorpay settings', async () => {
    putMock.mockResolvedValue({ data: { enabled: false } });
    await expect(razorpayService.updateSettings({ enabled: false })).resolves.toEqual({ enabled: false });
    expect(putMock).toHaveBeenCalledWith('/payments/razorpay/settings', { enabled: false });
  });
});
