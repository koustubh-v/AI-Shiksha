import { describe, expect, it, vi, beforeEach } from 'vitest';

const getMock = vi.fn();
vi.mock('@/lib/api', () => ({ default: { get: (...args: unknown[]) => getMock(...args) } }));

import { certificatesService } from './certificatesService';

describe('certificatesService', () => {
  beforeEach(() => vi.clearAllMocks());

  it('fetches current user certificates', async () => {
    getMock.mockResolvedValue({ data: [{ id: 'cert-1' }] });
    await expect(certificatesService.getMyCertificates()).resolves.toEqual([{ id: 'cert-1' }]);
    expect(getMock).toHaveBeenCalledWith('/certificates');
  });

  it('fetches a certificate by id', async () => {
    getMock.mockResolvedValue({ data: { id: 'cert-2' } });
    await expect(certificatesService.getCertificateById('cert-2')).resolves.toEqual({ id: 'cert-2' });
    expect(getMock).toHaveBeenCalledWith('/certificates/cert-2');
  });
});
