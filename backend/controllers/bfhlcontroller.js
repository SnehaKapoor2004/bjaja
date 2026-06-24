function buildTree(node, graph) {
    const children = graph[node] || [];

    const result = {};

    children.forEach((child) => {
        result[child] = buildTree(child, graph);
    });

    return result;
}

function calculateDepth(node, graph) {
    const children = graph[node] || [];

    if (children.length === 0) {
        return 1;
    }

    let maxDepth = 0;

    children.forEach((child) => {
        maxDepth = Math.max(
            maxDepth,
            calculateDepth(child, graph)
        );
    });

    return maxDepth + 1;
}

function hasCycle(node, graph, visited, pathVisited) {
    visited.add(node);
    pathVisited.add(node);

    const children = graph[node] || [];

    for (const child of children) {
        if (!visited.has(child)) {
            if (hasCycle(child, graph, visited, pathVisited)) {
                return true;
            }
        } else if (pathVisited.has(child)) {
            return true;
        }
    }

    pathVisited.delete(node);

    return false;
}

const processData = (req, res) => {
    const { data } = req.body;

    const invalid_entries = [];
    const valid_edges = [];

    const regex = /^[A-Z]->[A-Z]$/;

    // Validation
    data.forEach((item) => {
        const edge = item.trim();

        if (!regex.test(edge)) {
            invalid_entries.push(item);
            return;
        }

        const [parent, child] = edge.split("->");

        if (parent === child) {
            invalid_entries.push(item);
            return;
        }

        valid_edges.push(edge);
    });

    // Duplicate handling
    const seenEdges = new Set();
    const duplicateSet = new Set();
    const duplicate_edges = [];
    const unique_edges = [];

    valid_edges.forEach((edge) => {
        if (seenEdges.has(edge)) {
            if (!duplicateSet.has(edge)) {
                duplicate_edges.push(edge);
                duplicateSet.add(edge);
            }
        } else {
            seenEdges.add(edge);
            unique_edges.push(edge);
        }
    });

    // Graph Construction + Multi Parent Handling
    const graph = {};
    const childParent = {};
    const nodes = new Set();

    unique_edges.forEach((edge) => {
        const [parent, child] = edge.split("->");

        nodes.add(parent);
        nodes.add(child);

        // First parent wins
        if (childParent[child]) {
            return;
        }

        childParent[child] = parent;

        if (!graph[parent]) {
            graph[parent] = [];
        }

        graph[parent].push(child);
    });

  
// Find Roots
const roots = [];

nodes.forEach((node) => {
    if (!childParent[node]) {
        roots.push(node);
    }
});

const hierarchies = [];
const processedNodes = new Set();

// Process normal tree roots
roots.forEach((root) => {

    const visited = new Set();
    const pathVisited = new Set();

    const cyclePresent = hasCycle(
        root,
        graph,
        visited,
        pathVisited
    );

    visited.forEach(node => processedNodes.add(node));

    if (cyclePresent) {

        hierarchies.push({
            root,
            tree: {},
            has_cycle: true
        });

    } else {

        const tree = {};
        tree[root] = buildTree(root, graph);

        const depth = calculateDepth(root, graph);

        hierarchies.push({
            root,
            tree,
            depth
        });
    }
});

// Handle remaining disconnected cycle groups
nodes.forEach((node) => {

    if (!processedNodes.has(node)) {

        const visited = new Set();
        const pathVisited = new Set();

        const cyclePresent = hasCycle(
            node,
            graph,
            visited,
            pathVisited
        );

        if (cyclePresent) {

            const cycleRoot = [...visited].sort()[0];

            hierarchies.push({
                root: cycleRoot,
                tree: {},
                has_cycle: true
            });

            visited.forEach(v => processedNodes.add(v));
        }
    }
});

// Summary
let total_trees = 0;
let total_cycles = 0;

let largest_tree_root = "";
let maxDepth = -1;

hierarchies.forEach((item) => {

    if (item.has_cycle) {

        total_cycles++;

    } else {

        total_trees++;

        if (
            item.depth > maxDepth ||
            (
                item.depth === maxDepth &&
                (largest_tree_root === "" || item.root < largest_tree_root)
            )
        ) {
            maxDepth = item.depth;
            largest_tree_root = item.root;
        }
    }
});

const summary = {
    total_trees,
    total_cycles,
    largest_tree_root
};

res.status(200).json({
    user_id: "snehakapoor_04092004",
    email_id: "sneha2215.be23@chitkara.edu.in",
    college_roll_number: "2310992215",

    hierarchies,
    invalid_entries,
    duplicate_edges,
    summary
});
};
module.exports = processData;