function fetchRandomValues() {
    const used = new Set();
    let attempts = 0;
    while (used.size < MAX_VALUES && attempts < 1000) {
        attempts++;
        const v = Math.floor(Math.random() * (RANGE_HI - RANGE_LO + 1)) + RANGE_LO;
        if (used.has(v)) continue;
        used.add(v);
        root = BST.insert(root, v);
    }
}

// Hardcode the values here for your book figures
function fetchFixedValues() {
    const values = [80, 30, 70, 20, 40, 60, 50, 35, 45, 65];

    for (const v of values) {
        root = BST.insert(root, v);
    }
}

