// Patch global http/https agents to properly tunnel through HTTP proxy for HTTPS
const http = require('http');
const https = require('https');

const proxyUrl = process.env.HTTPS_PROXY || process.env.HTTP_PROXY || 'http://127.0.0.1:18080';
const m = proxyUrl.match(/^https?:\/\/([^:/]+):(\d+)/);
if (!m) {
  console.error('Bad proxy url', proxyUrl);
  process.exit(1);
}
const proxyHost = m[1];
const proxyPort = Number(m[2]);

const origHttpsRequest = https.request;
https.request = function patchedHttpsRequest(options, cb) {
  let opts = options;
  if (typeof opts === 'string') opts = new URL(opts);
  if (opts && opts.href && typeof opts.href === 'string') {
    const u = new URL(opts.href);
    opts = Object.assign({}, opts, { hostname: u.hostname, port: u.port || 443, path: u.pathname + u.search });
  }
  const host = (opts && (opts.host || opts.hostname)) || 'unknown';
  const port = (opts && (opts.port || 443)) || 443;

  const req = http.request({
    host: proxyHost,
    port: proxyPort,
    method: 'CONNECT',
    path: `${host}:${port}`,
    headers: { Host: `${host}:${port}` },
  });
  req.on('connect', (res, socket, head) => {
    const ctor = opts.agent && opts.agent.constructor;
    const agent = new https.Agent({ keepAlive: true, rejectUnauthorized: false });
    const inner = origHttpsRequest.call(https, options, cb);
    inner.on('socket', (s) => { /* tunnel assigned */ });
    // Re-issue with tunneled socket
    try {
      const newReq = (https.request || origHttpsRequest).call(https, Object.assign({}, options, { agent, createConnection: () => socket }), cb);
      if (cb) newReq.once('error', () => {});
      newReq.on('error', () => {});
      newReq.end && newReq.end();
    } catch (e) { /* ignore */ }
  });
  req.on('error', () => {});
  req.end();
  // Return a fake request-like object to keep axios happy
  const fake = {
    on: () => fake,
    once: () => fake,
    end: () => fake,
    write: () => true,
    setTimeout: () => fake,
    setNoDelay: () => fake,
    setSocketKeepAlive: () => fake,
    destroy: () => {},
  };
  return fake;
};
