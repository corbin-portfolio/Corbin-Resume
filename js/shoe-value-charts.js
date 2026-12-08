// Illustrative prices chosen for this example; these are not observed market sales.
const shoeSamples = [
    { id: 'running', label: 'Running shoes', before: 25, after: 45 },
    { id: 'leather', label: 'Leather sneakers', before: 35, after: 60 },
    { id: 'canvas', label: 'Canvas sneakers', before: 18, after: 32 },
    { id: 'basketball', label: 'Basketball shoes', before: 45, after: 75 },
    { id: 'skate', label: 'Skate shoes', before: 22, after: 40 }
];
const shoeSelect = document.getElementById('shoe-style');
const priceRows = document.getElementById('shoe-price-rows');
const gainRows = document.getElementById('shoe-gain-rows');
const dollars = value => '$' + value.toFixed(2);

function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
}

function makeBar(label, value, maximum, variant, prefix = '') {
    const row = makeElement('div', 'shoe-bar-line');
    const name = makeElement('span', 'shoe-bar-label', label);
    const track = makeElement('div', 'shoe-bar-track');
    const fill = makeElement('div', 'shoe-bar-fill ' + variant);
    fill.style.width = (value / maximum * 100) + '%';
    track.setAttribute('aria-hidden', 'true');
    track.append(fill);
    row.append(name, track, makeElement('span', 'shoe-bar-value', prefix + '$' + value));
    return row;
}

function renderShoeCharts(announce = false) {
    const selected = shoeSamples.filter(shoe => shoeSelect.value === 'all' || shoe.id === shoeSelect.value);
    priceRows.replaceChildren();
    gainRows.replaceChildren();
    for (const shoe of selected) {
        const group = makeElement('div', 'shoe-price-group');
        group.append(makeElement('h4', 'shoe-style-name', shoe.label));
        group.append(makeBar('Uncleaned', shoe.before, 80, 'bar-before'));
        group.append(makeBar('Cleaned', shoe.after, 80, 'bar-after'));
        priceRows.append(group);

        const gainGroup = makeElement('div', 'shoe-gain-group');
        gainGroup.append(makeElement('h4', 'shoe-style-name', shoe.label));
        gainGroup.append(makeBar('Added value', shoe.after - shoe.before, 30, 'bar-gain', '+'));
        gainRows.append(gainGroup);
    }
    const before = selected.reduce((total, shoe) => total + shoe.before, 0) / selected.length;
    const after = selected.reduce((total, shoe) => total + shoe.after, 0) / selected.length;
    const gain = after - before;
    document.getElementById('shoe-before').textContent = dollars(before);
    document.getElementById('shoe-after').textContent = dollars(after);
    document.getElementById('shoe-gain').textContent = '+' + dollars(gain);
    const subject = selected.length === 1 ? 'For ' + selected[0].label.toLowerCase() + ' in this example' : 'Across these sample styles';
    document.getElementById('shoe-takeaway').textContent = subject + ', cleaning adds ' + (selected.length > 1 ? 'an average of ' : '') + dollars(gain) + ' to the sale price per pair.';
    if (announce) {
        document.getElementById('shoe-chart-status').textContent = 'Showing ' + (selected.length === 1 ? selected[0].label : 'all five shoe styles') + '. Uncleaned: ' + dollars(before) + '. Cleaned: ' + dollars(after) + '. Added sale value: ' + dollars(gain) + '.';
    }
}
shoeSelect.addEventListener('change', () => renderShoeCharts(true));
renderShoeCharts();
document.getElementById('shoe-charts').hidden = false;
document.getElementById('shoe-chart-controls').hidden = false;
