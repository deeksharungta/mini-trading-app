import rateLimit, { normalizeIP } from '@fastify/rate-limit';
import type { FastifyInstance, FastifyRequest } from 'fastify';

// Opening every stock and period takes about 130. The limit is much higher because the website's
// own server asks for its visitors, who then share one address.
export const MAX_REQUESTS_PER_MINUTE = 1000;

export const limitRequests = (routes: FastifyInstance) =>
  routes.register(rateLimit, {
    max: MAX_REQUESTS_PER_MINUTE,
    timeWindow: '1 minute',
    keyGenerator: visitorAddress,
  });

// Railway passes the visitor's address on in this header. Without it, everyone would share one limit.
const visitorAddress = ({ headers, ip }: FastifyRequest) =>
  normalizeIP(String(headers['x-real-ip'] ?? ip));
