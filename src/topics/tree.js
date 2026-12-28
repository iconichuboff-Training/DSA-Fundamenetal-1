const code = `class TreeNode {
    int val;
    TreeNode left, right;
    TreeNode(int val) { this.val = val; }
}

// BST Search — O(log n) avg
TreeNode search(TreeNode root, int target) {
    if (root == null || root.val == target) return root;
    return target < root.val
        ? search(root.left, target)
        : search(root.right, target);
}

// Inorder Traversal (Left -> Root -> Right)
void inorder(TreeNode node) {
    if (node == null) return;
    inorder(node.left);
    System.out.print(node.val + " ");
    inorder(node.right);
}`;

export default {
  id: 'tree',
  title: 'Binary Tree & BST',
  shortTitle: 'Tree (BST)',
  group: '3. Tree',
  visualType: 'tree',
  definition: 'A hierarchical structure starting at a single root node branching to left/right children with no cycles. In a BST, left < parent < right.',
  description: 'Root/leaf anatomy, BST search for 40, and sorted Inorder traversal.',
  code,
  autoPlayMs: 2200,
  steps: [
    {
      title: 'Tree Anatomy: Root & Levels',
      explanation: 'A tree grows top-down from the root (50). This tree has 3 levels (height = 2).',
      line: 1,
      state: {
        badge: 'Root = 50 • Height = 2',
        activeNodes: [50],
        nodeTone: { 50: 'root' },
        visitedOrder: [],
        note: 'Parent nodes branch downward via edges to child nodes.',
      },
    },
    {
      title: 'Leaf Nodes (No Children)',
      explanation: 'Nodes 20, 40, 60, and 80 have no children — they are called leaves.',
      line: 3,
      state: {
        badge: '4 Leaf Nodes',
        activeNodes: [20, 40, 60, 80],
        nodeTone: { 50: 'dim', 30: 'parent', 70: 'parent', 20: 'leaf', 40: 'leaf', 60: 'leaf', 80: 'leaf' },
        visitedOrder: [],
        note: 'Internal nodes: 30, 70  •  Leaves: 20, 40, 60, 80',
      },
    },
    {
      title: 'BST Rule: Left < Parent < Right',
      explanation: 'Every node in the left subtree is < 50; every node in the right subtree is > 50.',
      line: 10,
      state: {
        badge: 'Left < 50 < Right',
        nodeTone: { 30: 'left', 20: 'left', 40: 'left', 50: 'root', 70: 'right', 60: 'right', 80: 'right' },
        visitedOrder: [],
        note: 'This ordering lets search skip half the tree at every step!',
      },
    },
    {
      title: 'BST Search (target = 40): At 50',
      explanation: '40 < 50, so ignore the entire right subtree and move LEFT to 30.',
      line: 10,
      state: {
        badge: 'Search 40 • Step 1',
        nodeTone: { 50: 'active', 30: 'next', 70: 'skip', 60: 'skip', 80: 'skip' },
        activeEdges: ['50-30'],
        visitedOrder: [],
        note: 'Compare: 40 < 50 → go left!',
      },
    },
    {
      title: 'BST Search (target = 40): At 30',
      explanation: '40 > 30, so skip 20 and move RIGHT to 40.',
      line: 12,
      state: {
        badge: 'Search 40 • Step 2',
        nodeTone: { 50: 'visited', 30: 'active', 20: 'skip', 40: 'next', 70: 'skip', 60: 'skip', 80: 'skip' },
        activeEdges: ['50-30', '30-40'],
        visitedOrder: [],
        note: 'Compare: 40 > 30 → go right!',
      },
    },
    {
      title: 'Found 40 in 3 Steps!',
      explanation: 'target == node.val (40). Fast O(log n) average search!',
      line: 9,
      state: {
        badge: 'Found! • 3 checks',
        nodeTone: { 50: 'visited', 30: 'visited', 40: 'found', 20: 'skip', 70: 'skip', 60: 'skip', 80: 'skip' },
        activeEdges: ['50-30', '30-40'],
        visitedOrder: [],
        note: 'Instead of checking all 7 nodes, BST checked only 3.',
      },
    },
    {
      title: 'Inorder Traversal: Left Subtree',
      explanation: 'Inorder visits Left → Root → Right. Left side prints: 20, 30, 40.',
      line: 18,
      state: {
        badge: 'Inorder: Left → Root → Right',
        nodeTone: { 20: 'found', 30: 'found', 40: 'found', 50: 'dim', 60: 'dim', 70: 'dim', 80: 'dim' },
        visitedOrder: [20, 30, 40],
        note: 'Recursively finish the left side before printing root 50.',
      },
    },
    {
      title: 'Inorder Traversal: Visit Root (50)',
      explanation: 'After finishing the left subtree, visit and print root 50.',
      line: 19,
      state: {
        badge: 'Visit Root: 50',
        nodeTone: { 20: 'visited', 30: 'visited', 40: 'visited', 50: 'active', 60: 'dim', 70: 'dim', 80: 'dim' },
        visitedOrder: [20, 30, 40, 50],
        note: 'Now recurse into the right subtree (70).',
      },
    },
    {
      title: 'Inorder Complete: Sorted Output!',
      explanation: 'Right subtree finishes 60, 70, 80 — BST Inorder always produces sorted order!',
      line: 20,
      state: {
        badge: 'Sorted Output • O(n)',
        nodeTone: { 20: 'found', 30: 'found', 40: 'found', 50: 'found', 60: 'found', 70: 'found', 80: 'found' },
        visitedOrder: [20, 30, 40, 50, 60, 70, 80],
        note: '20 → 30 → 40 → 50 → 60 → 70 → 80',
      },
    },
  ],
};
