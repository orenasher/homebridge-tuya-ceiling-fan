'use strict';
const test = require('node:test');
const assert = require('node:assert');
const EventEmitter = require('events');
const {TuyaCeilingFanPlatform} = require('../index.js');
const discovery = require('../lib/TuyaDiscovery');

const KEY = '0123456789abcdef';
const names = new Proxy({}, {get: (t, k) => k});
class Char { setProps() { return this; } onGet() { return this; } onSet(f) { this.set = f; return this; } }
class Svc {
    constructor() { this.c = {}; }
    getCharacteristic(k) { return this.c[k] || (this.c[k] = new Char()); }
    setCharacteristic() { return this; }
    updateCharacteristic() { return this; }
    testCharacteristic() { return false; }
}
class Acc {
    constructor(name, uuid) { this.displayName = name; this.UUID = uuid; this.context = {}; this.s = {}; }
    getService(k) { return this.s[k] || (this.s[k] = new Svc()); }
    getServiceById(k) { return this.getService(k); }
}
const setup = (devices, cached) => {
    const api = new EventEmitter();
    const removed = [];
    Object.assign(api, {
        platformAccessory: Acc, registerPlatformAccessories() {},
        unregisterPlatformAccessories: (a, b, list) => removed.push(...list.map(x => x.context.id)),
        hap: {
            uuid: {generate: s => s}, Categories: {FAN: 3}, Service: names, Characteristic: names,
            HAPStatus: {SERVICE_COMMUNICATION_FAILURE: -70402}, HapStatusError: class extends Error {},
        },
    });
    const log = {info() {}, warn() {}, error() {}, debug() {}};
    const p = new TuyaCeilingFanPlatform(log, {devices}, api);
    p.starts = [];
    const d = new EventEmitter();
    d.running = false; d.start = o => { p.starts.push(o.ids); d.running = true; return d; };
    d.stop = () => { d.running = false; };
    p.discovery = d;
    p.createDevice = props => Object.assign(new EventEmitter(), {
        context: props, connected: true, state: {}, setIp(ip) { this.context.ip = ip; },
    });
    cached.forEach(id => { const a = new Acc(id, `homebridge-tuya-ceiling-fan:${id}`); a.context.id = id; p.configureAccessory(a); });
    p.start();
    return {p, removed, d};
};

test('a wrong key keeps the fan; a fan taken out of the config is removed', () => {
    const {p, removed} = setup([{name: 'A', id: 'a', key: 'short'}, {name: 'B', id: 'b', key: KEY}], ['a', 'b', 'c']);
    assert.deepStrictEqual(removed, ['c']);
    assert.deepStrictEqual(p.starts, [['b']]);
    assert.throws(() => p.handlers.get('a')._write({60: true}));
    p.stop();
});

test('an entry without an id removes nothing', () => {
    const {p, removed} = setup([{name: 'A', key: KEY}], ['a']);
    assert.deepStrictEqual(removed, []);
    p.stop();
});

test('a fan that lost its connection is searched for and its new address used', () => {
    const {p, d} = setup([{name: 'A', id: 'a', key: KEY}], ['a']);
    d.emit('discover', {id: 'a', ip: '10.0.0.5', version: '3.4'});
    d.running = false; d.removeAllListeners();
    p._searchLost();
    assert.strictEqual(p.starts.length, 1); // connected: no search
    p.connected.get('a').connected = false;
    p._searchLost();
    assert.deepStrictEqual(p.starts[1], ['a']);
    d.emit('discover', {id: 'a', ip: '10.0.0.9', version: '3.4'});
    assert.strictEqual(p.connected.get('a').context.ip, '10.0.0.9');
    p.stop();
});

test('discovery reports a changed address and ignores very short packets', () => {
    discovery.log = {debug() {}};
    const seen = [];
    discovery.on('discover', x => seen.push(x.ip));
    ['1.1.1.1', '1.1.1.1', '1.1.1.2'].forEach(ip => discovery._onDiscover({gwId: 'q', ip}));
    assert.deepStrictEqual(seen, ['1.1.1.1', '1.1.1.2']);
    discovery._onDgramMessage(6666, Buffer.from('a'), {address: 'x'});
    discovery.removeAllListeners();
});
