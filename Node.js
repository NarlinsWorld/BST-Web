// BST node class
// ---------- BST ----------
class BSTNode {
    constructor(val) {
        this.val = val;
        this.left = null;
        this.right = null;
        this.parent = null;
    }
}

//We are having only 1 tree, so we don't bother with new BST().
//if we had initialized in main b=new BST();
//then everywhere in main or helpers or util, that has root would need b.root
class BST {
    constructor() {
        this.root = null;
    }

    balance(root) {
        let L = BST.inOrderIterative(this.root);
        if (L.length > 0) {
            let e = BST.middleElement(L);
            L = BST.sliceUpToElement(L, e);
            BST.insert(e);
            this.balance(e);




        }
    }

    //recursive insertion
    static insert(node, val) {
        if (node === null) return new BSTNode(val);
        if (val < node.val) {
            node.left = BST.insert(node.left, val);
            node.left.parent = node;
        }
        else {
            if (val > node.val) {
                node.right = BST.insert(node.right, val);
                node.right.parent = node;
            }
        }
        return node;
    }

    static inOrderIterative(root) {
        const result = [];
        let stack = [];
        let curr = root;

        while (curr !== null || stack.length > 0) {
            // Go to the leftmost node
            while (curr !== null) {
                stack.push(curr);
                curr = curr.left;
            }

            // Visit node
            curr = stack.pop();
            result.push(curr.val);
            // Move to right subtree
            curr = curr.right;
        }

        return result;
    }


 static fromSortedArray(arr, lo = 0, hi = arr.length - 1, parent = null) {
    if (lo > hi) return null;

    const mid = Math.floor((lo + hi) / 2);
    const node = new BSTNode(arr[mid]);
    node.parent = parent;

    node.left  = BST.fromSortedArray(arr, lo, mid - 1, node);
    node.right = BST.fromSortedArray(arr, mid + 1, hi, node);

    return node;
}
}