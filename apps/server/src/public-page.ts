import { lookup } from 'node:dns';
import type { IncomingMessage } from 'node:http';
import { get } from 'node:https';
import { BlockList, isIP, isIPv4, type LookupFunction } from 'node:net';

const TIMEOUT_MS = 3_000;
const MAX_LENGTH = 200_000;
const MAX_PICTURE_BYTES = 10_000_000;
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

const isPublic = (address: string) =>
  isIPv4(address) ? !PRIVATE.check(address) : PUBLIC_IPV6.check(address, 'ipv6');

// The connection uses the addresses checked here, so a name can't change its address in between.
const publicLookup: LookupFunction = (name, options, callback) =>
  lookup(name, { ...options, all: true }, (error, addresses) => {
    const isSafe = !error && addresses.every(({ address }) => isPublic(address));
    callback(error ?? (isSafe ? null : new Error(`${name} is not public`)), addresses);
  });

// Node doesn't look up an address that is already a number, so those are refused.
const isAllowed = ({ protocol, port, hostname }: URL) =>
  protocol === 'https:' && !port && !isIP(hostname.replace(/^\[|\]$/g, ''));

async function open(url: URL, signal: AbortSignal, redirects = 0): Promise<IncomingMessage> {
  if (redirects > MAX_REDIRECTS || !isAllowed(url)) throw new Error(`Can't open ${url.host}`);
  const response = await new Promise<IncomingMessage>((resolve, reject) => {
    const headers = {
      Accept: 'text/html,image/*',
      'User-Agent': 'Mozilla/5.0 (compatible; LinkPreview/1.0)',
    };
    const options = { headers, signal, lookup: publicLookup, autoSelectFamily: true };
    get(url, options, resolve).on('error', reject);
  });
  const { statusCode = 0, headers } = response;
  if (statusCode === 200) return response;
  response.destroy();
  if (statusCode < 300 || statusCode > 399 || !headers.location) {
    throw new Error(`${url.host} answered with ${statusCode}`);
  }
  return open(new URL(headers.location, url), signal, redirects + 1);
}

// Reads the start of a page, up to the end of its <head>.
export async function readPageHead(url: string) {
  const response = await open(new URL(url), AbortSignal.timeout(TIMEOUT_MS));
  response.setEncoding('utf8');
  let page = '';
  for await (const part of response) {
    page += part;
    if (part.includes('</head>') || page.length > MAX_LENGTH) break;
  }
  return page.slice(0, MAX_LENGTH);
}

// Some websites name a picture that never loads.
export async function isPicture(url: string) {
  const response = await open(new URL(url), AbortSignal.timeout(TIMEOUT_MS));
  response.destroy();
  return response.headers['content-type']?.startsWith('image/') ?? false;
}

export async function readPicture(url: string) {
  const response = await open(new URL(url), AbortSignal.timeout(TIMEOUT_MS));
  const parts: Buffer[] = [];
  let size = 0;
  for await (const part of response) {
    size += part.length;
    if (size > MAX_PICTURE_BYTES) throw new Error(`${url} is too large`);
    parts.push(part);
  }
  return Buffer.concat(parts);
}
