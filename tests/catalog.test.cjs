const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const context = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(root, 'dist/app.js'), 'utf8').split('function read(')[0], context);
for (const name of ['reference-data.js', 'catalog-complete.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, 'dist', name), 'utf8'), context);
}
const data = vm.runInContext('JSON.parse(JSON.stringify({categories,servicePages,tierPages,optionSets,catalog,referenceGroups}))', context);
const visible = new Set(data.categories.flatMap(c => c[1]));
let cardCount = 0;
for (const name of visible) {
  const pages = data.tierPages[name] ? Object.values(data.tierPages[name]) : [data.servicePages[name]];
  assert(pages.every(Boolean), `Missing service page: ${name}`);
  for (const page of pages) {
    assert(page.groups.length, `Empty page: ${name}`);
    for (const [heading, image, cards] of page.groups) {
      assert(heading && cards.length, `Empty section in ${name}`);
      for (const img of [image, ...cards.map(c => c.image)].filter(Boolean)) {
        assert(fs.existsSync(path.join(root, 'dist/assets/reference', img + '.png')), `Missing image: ${img}`);
      }
      for (const card of cards) {
        assert(card.title && Number.isFinite(card.price) && card.price >= 0, `Invalid card in ${name}`);
        cardCount++;
      }
    }
  }
}
for (const [key, set] of Object.entries(data.optionSets)) {
  assert(set.choices.length > 1, `Incomplete options: ${key}`);
  for (const choice of set.choices) {
    const [service, index] = choice.key.split('|');
    const item = data.catalog[service]?.[index];
    assert(item && item[1] === choice.price && item[0].includes(choice.label), `Option/cart mismatch: ${choice.key}`);
  }
}
assert.equal(data.servicePages['Bathroom Cleaning'].groups[1][2][0].price, 958);
assert.equal(data.servicePages['Bathroom Cleaning'].groups[1][2][1].price, 1377);
assert.equal(data.servicePages['Kitchen Cleaning'].groups[0][2][0].price, 548);
assert.equal(data.referenceGroups[3].groups.flatMap(g => g[1]).length, 12);
assert.equal(data.referenceGroups[6].groups.flatMap(g => g[1]).length, 12);
console.log(`PASS: ${visible.size} service routes, ${cardCount} cards, ${Object.keys(data.optionSets).length} option sets, all referenced images and reference prices.`);
