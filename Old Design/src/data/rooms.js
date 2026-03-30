// ─────────────────────────────────────────────────────────────────────────────
// All coordinates are PERCENTAGES of the map image (1600 × 1448 px).
// xp = pixelX / 1600 * 100,  yp = pixelY / 1448 * 100
// ─────────────────────────────────────────────────────────────────────────────

// Corridor graph nodes — these are waypoints ON the actual light-gray hallways
const NODES = {
  // ── Main vertical spine (x ≈ 36.9 %) ─────────────────────────────────────
  N1:  { xp: 36.9, yp: 18.4 },  // top of vertical spine
  N2:  { xp: 36.9, yp: 35.9 },  // junction: spine meets top-horizontal stub
  N3:  { xp: 36.9, yp: 38.7 },  // junction: spine meets MAIN horizontal
  N4:  { xp: 36.9, yp: 68.2 },  // bottom of vertical spine

  // ── Main horizontal corridor (y ≈ 38.7 %) ────────────────────────────────
  N5:  { xp: 15.0, yp: 38.7 },  // left end  (meets left vertical)
  N6:  { xp: 69.4, yp: 38.7 },  // mid-right junction
  N7:  { xp: 79.1, yp: 38.7 },  // right junction (meets right vertical)
  N8:  { xp: 91.9, yp: 38.6 },  // far-right end

  // ── Left vertical (x ≈ 13.9 %) ───────────────────────────────────────────
  N9:  { xp: 13.9, yp: 35.9 },  // top of left vertical (meets main horiz)
  N10: { xp: 13.9, yp: 63.3 },  // bottom of left vertical

  // ── Right vertical (x ≈ 79.1 %) ──────────────────────────────────────────
  N11: { xp: 79.1, yp: 23.3 },  // top of right vertical
  N12: { xp: 79.1, yp: 62.8 },  // bottom of right vertical
};

// Corridor edges (undirected)
const EDGES = [
  ['N1', 'N2'], ['N2', 'N3'], ['N3', 'N4'],          // vertical spine
  ['N5', 'N3'], ['N3', 'N6'], ['N6', 'N7'], ['N7', 'N8'], // main horizontal
  ['N9', 'N5'],                                       // left-top to main horiz
  ['N5', 'N10'],                                      // left vertical down
  ['N11', 'N7'], ['N7', 'N12'],                       // right vertical
  ['N2', 'N9'],                                       // top-left shortcut
];

// Each room has:
//   xp, yp  — visual center (for placing the marker on screen)
//   entry   — nearest corridor NODE key (where the path starts/ends)
export const ROOMS = {
  // ── Rooms off the top vertical spine ──────────────────────────────────────
  sd:  { label: 'Software development', xp: 22.5, yp: 22.0, entry: 'N2' },
  av:  { label: 'Audio visueel',        xp: 28.0, yp: 16.0, entry: 'N1' },
  pet: { label: 'Podium evnt techniek', xp: 43.0, yp: 14.5, entry: 'N1' },
  ss:  { label: 'Sign specialist',      xp: 50.0, yp: 14.0, entry: 'N1' },
  mr:  { label: 'Media redactie',       xp: 54.0, yp: 22.0, entry: 'N2' },
  rv:  { label: 'Ruimtelijk vormgever', xp: 47.0, yp: 30.0, entry: 'N2' },

  // ── Rooms off the right vertical ──────────────────────────────────────────
  ga:  { label: 'Game artist',          xp: 74.0, yp: 19.0, entry: 'N11' },
  mv:  { label: 'Media vormgever',      xp: 83.0, yp: 20.0, entry: 'N11' },
  ec:  { label: 'E-commerce design',    xp: 84.0, yp: 31.0, entry: 'N7'  },

  // ── Rooms off the left vertical ───────────────────────────────────────────
  ac:  { label: 'Acteur',               xp:  7.5, yp: 47.0, entry: 'N5'  },
  cp:  { label: 'Creatieve productie',  xp: 17.5, yp: 55.0, entry: 'N10' },
  fa:  { label: 'Film acteur',          xp:  8.0, yp: 62.0, entry: 'N10' },

  // ── Rooms off the bottom of the spine / main horiz ────────────────────────
  id:  { label: 'Immersive designer',   xp: 55.0, yp: 59.0, entry: 'N4'  },
  aa:  { label: 'All around mediamaker',xp: 68.5, yp: 59.0, entry: 'N6'  },

  // ── Detached blocks (route via nearest node) ──────────────────────────────
  sg:  { label: 'Sound & gaming',       xp: 11.5, yp: 84.0, entry: 'N10' },
  br:  { label: 'Broadcast & redactie', xp: 66.0, yp: 86.0, entry: 'N4'  },
};

// ─────────────────────────────────────────────────────────────────────────────
// Graph-based shortest-path routing (Dijkstra on corridor nodes)
// Returns an SVG path string in natural image pixels (viewBox 1600×1448)
// ─────────────────────────────────────────────────────────────────────────────
const IMG_W = 1600;
const IMG_H = 1448;

function dist(a, b) {
  const dx = (a.xp - b.xp) * IMG_W / 100;
  const dy = (a.yp - b.yp) * IMG_H / 100;
  return Math.sqrt(dx * dx + dy * dy);
}

function dijkstra(startNode, endNode) {
  const visited = new Set();
  const cost    = {};
  const prev    = {};
  Object.keys(NODES).forEach(k => { cost[k] = Infinity; prev[k] = null; });
  cost[startNode] = 0;

  // Build adjacency
  const adj = {};
  Object.keys(NODES).forEach(k => (adj[k] = []));
  EDGES.forEach(([a, b]) => {
    adj[a].push(b);
    adj[b].push(a);
  });

  while (true) {
    // Pick unvisited node with lowest cost
    let u = null;
    Object.keys(cost).forEach(k => {
      if (!visited.has(k) && (u === null || cost[k] < cost[u])) u = k;
    });
    if (u === null || cost[u] === Infinity || u === endNode) break;
    visited.add(u);
    adj[u].forEach(v => {
      const d = cost[u] + dist(NODES[u], NODES[v]);
      if (d < cost[v]) { cost[v] = d; prev[v] = u; }
    });
  }

  // Reconstruct path
  const path = [];
  let cur = endNode;
  while (cur !== null) { path.unshift(cur); cur = prev[cur]; }
  return path; // array of node keys
}

export function buildRoutePath(fromKey, toKey) {
  const fromRoom = ROOMS[fromKey];
  const toRoom   = ROOMS[toKey];
  if (!fromRoom || !toRoom) return '';

  const startNode = fromRoom.entry;
  const endNode   = toRoom.entry;

  const toPixel = (xp, yp) => [
    (xp / 100) * IMG_W,
    (yp / 100) * IMG_H,
  ];

  // Start: room center → entry node
  const [fx, fy] = toPixel(fromRoom.xp, fromRoom.yp);
  const [tx, ty] = toPixel(toRoom.xp,   toRoom.yp);

  if (startNode === endNode) {
    // Same corridor node — straight line through corridor
    const [ex, ey] = toPixel(NODES[startNode].xp, NODES[startNode].yp);
    return `M ${fx} ${fy} L ${ex} ${ey} L ${tx} ${ty}`;
  }

  const nodePath = dijkstra(startNode, endNode);
  if (nodePath.length === 0) return `M ${fx} ${fy} L ${tx} ${ty}`;

  const parts = [`M ${fx} ${fy}`];
  nodePath.forEach(nk => {
    const [nx, ny] = toPixel(NODES[nk].xp, NODES[nk].yp);
    parts.push(`L ${nx} ${ny}`);
  });
  parts.push(`L ${tx} ${ty}`);

  return parts.join(' ');
}
