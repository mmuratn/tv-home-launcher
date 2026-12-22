const assert = require('assert');
const { move } = require('./app/main.js');

assert.strictEqual(move(0, 39, 6), 1); // right
assert.strictEqual(move(0, 37, 6), 0); // left edge
assert.strictEqual(move(1, 40, 6), 5); // down a row
assert.strictEqual(move(3, 40, 6), 3); // no tile below
assert.strictEqual(move(5, 38, 6), 1); // up a row
assert.strictEqual(move(0, 13, 6), 0); // other keys ignored
const { pickApps } = require('./app/main.js');
const names = ['Other', 'SmartThings', 'YouTube', 'TizenBrewService', 'Кинопоиск', 'TizenBrewNextGeneration', 'Netflix'];
assert.deepStrictEqual(pickApps(names.map(n => ({ name: n }))).map(a => a.name),
  ['TizenBrewNextGeneration', 'Netflix', 'Кинопоиск', 'YouTube', 'SmartThings', 'Other', 'TizenBrewService']);
console.log('ok');
