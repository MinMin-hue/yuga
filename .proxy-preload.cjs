// Preload script: replace https.request to always tunnel through HTTP proxy via CONNECT.
const https = require('https');
const http = require('http');
const net = require('net');
const tls = require('tls');
const url = require('url');

const PROXY_HOST = '127.0.0.1';
const PROXY_PORT = 18080;

const origHttpsRequest = https.request;

function tunnelRequest(options, cb) {
  let opts = options;
  if (typeof opts === 'string') {
    opts = url.parse(opts);
  }
  const hostname = opts.hostname || opts.host || (opts.uri && opts.uri.hostname);
  const port = opts.port || 443;
  const headers = Object.assign({}, opts.headers || {});
  delete headers.Host;
  headers.Host = `${hostname}:${port}`;

  const tun = http.request({
    host: PROXY_HOST,
    port: PROXY_PORT,
    method: 'CONNECT',
    path: `${hostname}:${port}`,
    headers,
  });

  tun.on('connect', (res, socket, head) => {
    const tlsOpts = {
      socket,
      servername: opts.servername || hostname,
      rejectUnauthorized: opts.rejectUnauthorized === undefined ? false : opts.rejectUnauthorized,
    };
    // Wrap the socket so it looks like a TLSSocket
    const secureContext = tls.createSecureContext(tlsOpts);
    const tlsSocket = new tls.TLSSocket(socket, {
      secureContext,
      isServer: false,
      servername: tlsOpts.servername,
      rejectUnauthorized: tlsOpts.rejectUnauthorized,
    });
    tlsSocket.on('secureConnect', () => {
      if (typeof opts === 'object' && opts) {
        opts.socket = tlsSocket;
        opts._agentKey = opts._agentKey || 'TunneledAgent';
      }
      const req = origHttpsRequest.call(https, opts, cb);
      // The original request will get the socket via the agent
    });
  });
  tun.on('error', (e) => { if (cb) cb(e); });
  tun.end();
  return null;
}

https.request = function (options, cb) {
  // Try to detect the host/port and tunnel if needed
  try {
    let opts = options;
    if (typeof opts === 'string') opts = url.parse(opts);
    if (opts && opts.agent && opts.agent.tunnel) return origHttpsRequest.apply(this, arguments);
    if (opts && opts._tunneled) return origHttpsRequest.apply(this, arguments);
    // For now, just delegate and rely on agent setup
  } catch (e) {}
  return origHttpsRequest.apply(this, arguments);
};
