let root = null;
let balancedRoot = null;
let view = 'original'; // 'original' / 'balanced'


// ---------- Config ----------
const MAX_VALUES = 12;
const RANGE_LO = 2;
const RANGE_HI = 99;
const NODE_R = 16; // Radius of the node circles

// ---------- Setup ----------
function setup() {
  const cnvs = createCanvas(900, 600);
  cnvs.parent('cvs');
  textAlign(CENTER, CENTER);
  textSize(16);

}

// ---------- Draw ----------
function draw() {
  background(255);
  const tree = (view === 'balanced') ? balancedRoot : root;
  if (!tree) return;

  // 1. Assign slots via in-order traversal
  const nodes = [];
  assignSlots(tree, nodes);

  // 2. Figure out geometry
  const marginX = 60;
  const marginTop = 50;
  const usableW = width - 2 * marginX;
  const hGap = nodes.length > 1 ? usableW / (nodes.length - 1) : 0;

  const maxDepth = getDepth(tree);
  const usableH = height - 2 * marginTop;
  const vGap = maxDepth > 0 ? Math.min(usableH / maxDepth, 100) : 0;

  // 3. Draw
  drawTree(tree, marginX, marginTop, hGap, vGap);
}

// In-order traversal: fills `out` with nodes in left→root→right order
function assignSlots(node, out) {
  if (!node) return;
  assignSlots(node.left, out);
  out.push(node);
  assignSlots(node.right, out);
}

function getDepth(node) {
  if (!node) return 0;
  return 1 + Math.max(getDepth(node.left), getDepth(node.right));
}

function drawTree(node, marginX, marginTop, hGap, vGap) {
  // Pre-compute each node's (x, y) so lines and text agree
  const positions = new Map();
  let slotIndex = 0;

  (function place(n, depth) {
    if (!n) return;
    place(n.left, depth + 1);
    positions.set(n, {
      x: marginX + slotIndex * hGap,
      y: marginTop + depth * vGap,
    });
    slotIndex++;
    place(n.right, depth + 1);
  })(node, 0);

  // Draw edges first
  stroke(0);
  strokeWeight(1.5);
  noFill();
  for (const [n, pos] of positions) {
    if (n.left) {
      const c = positions.get(n.left);
      drawShortenedLine(pos.x, pos.y, c.x, c.y, NODE_R);
    }
    if (n.right) {
      const c = positions.get(n.right);
      drawShortenedLine(pos.x, pos.y, c.x, c.y, NODE_R);
    }
  }

  // Draw circles (light grey outline, white fill)
  stroke(200);       // Light grey outline
  strokeWeight(2);
  fill(255);         // White fill so the line doesn't show through
  for (const pos of positions.values()) {
    ellipse(pos.x, pos.y, NODE_R * 2, NODE_R * 2);
  }

  // Draw text on top
  noStroke();
  fill(0);
  for (const [n, pos] of positions) {
    text(n.val, pos.x, pos.y);
  }
}

// Helper to draw a line that stops short of the circles
function drawShortenedLine(x1, y1, x2, y2, r) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const buffer = 2; // Small gap between line and circle

  // Start slightly outside the parent's circle
  const sx = x1 + Math.cos(angle) * (r + buffer);
  const sy = y1 + Math.sin(angle) * (r + buffer);

  // End slightly outside the child's circle
  const ex = x2 - Math.cos(angle) * (r + buffer);
  const ey = y2 - Math.sin(angle) * (r + buffer);

  line(sx, sy, ex, ey);
}

// ---------- Interaction ----------
function keyPressed() {
  if (key === 'i') {
    const input = prompt(
      `Enter one or more 2-digit values, comma-separated (${RANGE_LO}–${RANGE_HI}):`
    );
    if (input === null) return; // user cancelled

    const values = input
      .split(',')
      .map(s => s.trim())
      .filter(s => s.length > 0);

    const valid = [];
    for (const s of values) {
      const v = parseInt(s, 10);
      if (isNaN(v) || v < RANGE_LO || v > RANGE_HI) {
        console.warn(`Skipping invalid value: "${s}"`);
        continue;
      }
      valid.push(v);
    }

    for (const v of valid) {
      root = BST.insert(root, v);
    }

    console.log(`Inserted ${valid.length} value(s):`, valid);
  } else if (key === 's') {
    saveCanvas('bst-figure', 'png');
  }
}




function doSomething() {
  if (btnVariable) {
    // ON branch
  } else {
    // OFF branch
  }
}