import { describe, expect, it, vi, beforeEach } from 'vitest';
import axios from 'axios';
import { supportService } from './supportService';

vi.mock('axios');

describe('supportService', () => {
  beforeEach(() => vi.clearAllMocks());

  it('fetches current user support tickets with credentials', async () => {
    vi.mocked(axios.get).mockResolvedValue({ data: [{ id: 1, subject: 'Help' }] });
    await expect(supportService.getMyTickets()).resolves.toEqual([{ id: 1, subject: 'Help' }]);
    expect(axios.get).toHaveBeenCalledWith(expect.stringContaining('/support/tickets'), {
      withCredentials: true,
    });
  });

  it('creates a ticket with credentials', async () => {
    const payload = { subject: 'Bug', description: 'Details', category: 'technical' as const };
    vi.mocked(axios.post).mockResolvedValue({ data: { id: 2, ...payload } });
    const res = await supportService.createTicket(payload);
    expect(res.id).toBe(2);
    expect(axios.post).toHaveBeenCalled();
  });
});
