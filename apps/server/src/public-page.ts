import { lookup } from 'node:dns/promises';
import { BlockList, isIPv4 } from 'node:net';

const TIMEOUT_MS = 3_000;
const MAX_LENGTH = 200_000;
const MAX_REDIRECTS = 3;

const PRIVATE = new BlockList();
const PRIVATE_IPV4 = [
  ['0.0.0.0', 8],
  ['10.0.0.0', 8],
  ['100.64.0.0', 10],
  ['127.0.0.0', 8],
  ['169.254.0.0', 16],
  ['172.16.0.0', 12],
  ['192.168.0.0', 16],
  ['224.0.0.0', 3],
] as const;
for (const [network, prefix] of PRIVATE_IPV4) PRIVATE.addSubnet(network, prefix);
// Every public IPv6 address starts with 2 or 3.
const PUBLIC_IPV6 = new BlockList();
PUBLIC_IPV6.addSubnet('2000::', 3, 'ipv6');

const isPublicAddress = (address: string) =>
  isIPv4(address) ? !PRIVATE.check(address) : PUBLIC_IPV6.check(address, 'ipv6');

// Links come from outside, so they must not lead to a machine next to the server.
async function isPublic({ protocol, port, hostname }: URL) {
  if (protocol !== 'https:' || port) return false;
  const addresses = await lookup(hostname.replace(/^\[|\]$/g, ''), { all: true });
  return addresses.every(({ address }) => isPublicAddress(address));
}

async function open(url: URL, signal: AbortSignal, redirects = 0): Promise<Response | undefined> {
  if (redirects > MAX_REDIRECTS || !(await isPublic(url))) return undefined;
  const response = await fetch(url, {
    headers: { Accept: 'text/html', 'User-Agent': 'Mozilla/5.0 (compatible; LinkPreview/1.0)' },
    // Each new address has to be checked too.
    redirect: 'manual',
    signal,
  });
  const next = response.headers.get('location');
  if (response.status < 300 || response.status > 399 || !next) return response;
  await response.body?.cancel();
  return open(new URL(next, url), signal, redirects + 1);
}

// Reads the start of a page, up to the end of its <head>.
export async function readPageHead(url: string) {
  const response = await open(new URL(url), AbortSignal.timeout(TIMEOUT_MS));
  if (!response?.ok || !response.body) return '';
  let page = '';
  for await (const part of response.body.pipeThrough(new TextDecoderStream())) {
    page += part;
    if (part.includes('</head>') || page.length > MAX_LENGTH) break;
  }
  return page.slice(0, MAX_LENGTH);
}
