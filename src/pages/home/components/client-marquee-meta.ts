import type { Client } from '@/entities/clients'

export type ClientMarqueeVariant = 'row' | 'wordmark' | 'ledger' | 'stamp'

export function clientMeta(client: Client, since: string) {
  return client.since && client.since !== '-' ? `${since} ${client.since}` : client.industry
}
