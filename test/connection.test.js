'use strict';
const test = require('node:test');
const assert = require('node:assert');
const net = require('net');
const crypto = require('crypto');
const TuyaAccessory = require('../lib/TuyaAccessory');

const KEY = '0123456789abcdef';
const hmac = (d, k) => crypto.createHmac('sha256', k).update(d).digest();
const ecb = (d, k, enc) => {
    const c = enc ? crypto.createCipheriv('aes-128-ecb', k, null) : crypto.createDecipheriv('aes-128-ecb', k, null);
    c.setAutoPadding(false);
    return Buffer.concat([c.update(d), c.final()]);
};
const pad = d => { const n = 16 - (d.length % 16); return Buffer.concat([d, Buffer.alloc(n, n)]); };
const frame = (cmd, data, key, badChecksum) => {
    const body = ecb(pad(data), key, true);
    const head = Buffer.alloc(20); // with a 4-byte return code of 0
    head.writeUInt32BE(0x55aa, 0); head.writeUInt32BE(cmd, 8); head.writeUInt32BE(body.length + 40, 12);
    const start = Buffer.concat([head, body]);
    const sum = hmac(start, key);
    if (badChecksum) sum[0] ^= 0xff;
    return Buffer.concat([start, sum, Buffer.from('0000aa55', 'hex')]);
};

// A small protocol 3.4 fan. `bad(cmd, connection)` says which answers get a wrong checksum.
const fakeFan = (host, bad = () => false) => new Promise(resolve => {
    let n = 0;
    const socks = new Set();
    const server = net.createServer(s => {
        const c = ++n; let local, remote, session;
        socks.add(s); s.on('error', () => {});
        s.on('data', d => {
            while (d.length >= 16) {
                const len = 16 + d.readUInt32BE(12), cmd = d.readUInt32BE(8), key = session || KEY;
                const msg = ecb(d.subarray(16, len - 36), key, false);
                d = d.subarray(len);
                if (cmd === 3) {
                    local = msg.subarray(0, 16); remote = crypto.randomBytes(16);
                    s.write(frame(4, Buffer.concat([remote, hmac(local, KEY)]), KEY, bad(4, c)));
                } else if (cmd === 5) {
                    session = ecb(Buffer.from(local.map((b, i) => b ^ remote[i])), KEY, true);
                } else if (cmd === 16) {
                    s.write(frame(16, Buffer.from('{"dps":{"60":true,"62":"3"}}'), session, bad(16, c)));
                }
            }
        });
    });
    server.listen(0, host, () => resolve({
        port: server.address().port, count: () => n,
        close: () => { socks.forEach(s => s.destroy()); server.close(); },
    }));
});
const logger = () => { const l = {warns: []}; ['info', 'error', 'debug'].forEach(k => { l[k] = () => {}; }); l.warn = m => l.warns.push(m); return l; };
const open = (log, ip, port, key = KEY) => new TuyaAccessory({id: 'x', key, ip, port, version: '3.4', name: 'Fan', log});
const change = d => new Promise(r => d.once('change', (c, state) => r(state)));
const closeDevice = d => {
    d._connect = () => {}; clearTimeout(d._socket._errorReconnect); clearTimeout(d._socket._connTimeout); d._socket.destroy();
};

for (const cmd of [4, 16]) {
    test(`wrong checksum (command ${cmd}): logged, closed, then connects again`, {timeout: 20000}, async () => {
        const fan = await fakeFan('127.0.0.1', (c, n) => c === cmd && n === 1);
        const log = logger(), d = open(log, '127.0.0.1', fan.port);
        assert.strictEqual((await change(d))['62'], '3');
        assert.strictEqual(fan.count(), 2);
        assert.strictEqual(log.warns.length, 1);
        assert.match(log.warns[0], /checksum/);
        closeDevice(d); fan.close();
    });
}

test('a key of the right length but wrong does not throw and is logged once', {timeout: 20000}, async () => {
    const fan = await fakeFan('127.0.0.1');
    const log = logger(), d = open(log, '127.0.0.1', fan.port, 'fedcba9876543210');
    await new Promise(r => setTimeout(r, 7000));
    assert.ok(fan.count() >= 2);
    assert.strictEqual(log.warns.length, 1);
    closeDevice(d); fan.close();
});

test('setIp moves the connection to the new address', {timeout: 20000}, async () => {
    const a = await fakeFan('127.0.0.1');
    const log = logger(), d = open(log, '127.0.0.1', a.port);
    await change(d);
    const b = await fakeFan('127.0.0.2');
    d.context.port = b.port;
    d.setIp('127.0.0.2');
    assert.strictEqual(d.connected, false);
    await new Promise(r => d.once('connect', r));
    assert.strictEqual(b.count(), 1);
    closeDevice(d); a.close(); b.close();
});
