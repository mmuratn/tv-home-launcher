var COLS = 4;

// apps: [{id, name}] as installed on the TV. Returns the tiles to show, in order.
var ORDER = [
  /tizenbrew(?!service)/i, /netflix/i, /prime video/i, /kinopoisk|кинопоиск/i,
  /youtube/i, /yandex|яндекс/i, /gallery|галерея/i, /smart ?things/i
];

function pickApps(apps) {
  function rank(app) {
    for (var i = 0; i < ORDER.length; i++) if (ORDER[i].test(app.name)) return i;
    return ORDER.length;
  }
  return apps.slice().sort(function (a, b) { return rank(a) - rank(b); });
}

// Remote arrows: 37 left, 38 up, 39 right, 40 down. Stays put at the edges.
function move(i, key, count) {
  var step = { 37: -1, 38: -COLS, 39: 1, 40: COLS }[key] || 0;
  var next = i + step;
  return next < 0 || next >= count ? i : next;
}

function start() {
  var msg = document.getElementById('msg');
  var grid = document.getElementById('grid');
  var apps = [], sel = 0;

  function draw() {
    grid.textContent = '';
    apps.forEach(function (app, i) {
      var tile = document.createElement('div');
      tile.className = i === sel ? 'tile on' : 'tile';
      tile.textContent = app.name;
      grid.appendChild(tile);
    });
    if (grid.children[sel]) grid.children[sel].scrollIntoView({ block: 'nearest' });
  }

  function fail(e) { msg.textContent = 'Error: ' + (e && e.message || e); }

  document.addEventListener('keydown', function (e) {
    if (e.keyCode === 10009) return history.back(); // remote Back
    if (e.keyCode === 13 && apps[sel]) return tizen.application.launch(apps[sel].id, null, fail);
    sel = move(sel, e.keyCode, apps.length);
    draw();
  });

  try {
    tizen.application.getAppsInfo(function (list) {
      apps = pickApps(list.filter(function (a) { return a.show; })
        .map(function (a) { return { id: a.id, name: a.name }; }));
      draw();
    }, fail);
  } catch (e) { fail(e); }
}

if (typeof document !== 'undefined') start();
else module.exports = { move: move, pickApps: pickApps };
