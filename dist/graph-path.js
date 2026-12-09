class MinHeap {
  constructor() {
    this.items = [];
  }
  get size() {
    return this.items.length;
  }
  push(entry) {
    this.items.push(entry);
    this._bubbleUp(this.items.length - 1);
  }
  pop() {
    if (!this.items.length) return null;
    const top = this.items[0];
    const last = this.items.pop();
    if (this.items.length) {
      this.items[0] = last;
      this._sinkDown(0);
    }
    return top;
  }
  _bubbleUp(index) {
    while (index > 0) {
      const parent = (index - 1) >> 1;
      if (this.items[parent].dist <= this.items[index].dist) break;
      [this.items[parent], this.items[index]] = [this.items[index], this.items[parent]];
      index = parent;
    }
  }
  _sinkDown(index) {
    const length = this.items.length;
    while (true) {
      const left = index * 2 + 1;
      const right = left + 1;
      let smallest = index;
      if (left < length && this.items[left].dist < this.items[smallest].dist) smallest = left;
      if (right < length && this.items[right].dist < this.items[smallest].dist) smallest = right;
      if (smallest === index) break;
      [this.items[index], this.items[smallest]] = [this.items[smallest], this.items[index]];
      index = smallest;
    }
  }
}

function hasNearDeadline(node, now) {
  const raw = node?.due || node?.evidence?.cadence || '';
  const match = /\b(\d{4}-\d{2}-\d{2})\b/.exec(raw);
  if (!match) return false;
  const ts = Date.parse(match[1] + 'T23:59:59+05:30');
  if (Number.isNaN(ts)) return false;
  const days = (ts - now) / 86400000;
  return days >= 0 && days <= 30;
}

function computeEdgeWeight(fromNode, toNode, kind, mode, now) {
  if (mode === 'hops') return 1;
  if (toNode?.done) return 0.2;
  if (kind === 'unlock') {
    const base = fromNode?.done ? 0.4 : 0.8;
    return hasNearDeadline(toNode, now) ? Math.max(0.25, base - 0.15) : base;
  }
  if (kind === 'related') {
    return hasNearDeadline(toNode, now) ? 0.85 : 1.0;
  }
  if (kind === 'down') {
    if (hasNearDeadline(toNode, now)) return 0.75;
    return toNode?.type === 'task' ? 1.15 : 1.0;
  }
  if (kind === 'up') {
    return 2.0;
  }
  return 1.0;
}

/**
 * Build a directed, strictly positive-weighted adjacency list from Dayboard's
 * node hierarchy and dependency/relation links.
 */
export function buildWeightedGraph(graph, relations = [], options = {}) {
  const {mode = 'weighted', includeHierarchy = true, now = Date.now()} = options;
  const adj = new Map();
  const addEdge = (from, to, kind, label = '') => {
    if (!from || !to || from === to) return;
    const fromNode = graph.nodes.get(from);
    const toNode = graph.nodes.get(to);
    if (!fromNode || !toNode) return;
    if (!adj.has(from)) adj.set(from, []);
    const weight = computeEdgeWeight(fromNode, toNode, kind, mode, now);
    const list = adj.get(from);
    const existing = list.find(e => e.to === to);
    if (existing) {
      if (weight < existing.weight) {
        existing.weight = weight;
        existing.kind = kind;
        existing.label = label;
      }
      return;
    }
    list.push({to, kind, weight, label});
  };

  for (const id of graph.nodes.keys()) adj.set(id, []);

  if (includeHierarchy) {
    for (const node of graph.nodes.values()) {
      if (!node.parent || !graph.nodes.has(node.parent)) continue;
      addEdge(node.parent, node.id, 'down', 'branch');
      addEdge(node.id, node.parent, 'up', 'parent');
    }
  }

  for (const edge of relations) {
    if (!edge?.from || !edge?.to || !graph.nodes.has(edge.from) || !graph.nodes.has(edge.to)) continue;
    if (edge.kind === 'after') {
      // In capture.js/map.js, edge.from "Depends on" edge.to -> unlock direction flows prereq -> dependent.
      addEdge(edge.to, edge.from, 'unlock', 'unlocks');
      if (mode === 'weighted' || options.allowReverseAfter) {
        addEdge(edge.from, edge.to, 'up', 'prerequisite');
      }
    } else {
      addEdge(edge.from, edge.to, 'related', 'related');
      addEdge(edge.to, edge.from, 'related', 'related');
    }
  }

  return adj;
}

/**
 * Run Dijkstra's single-source shortest-path algorithm from startId across all
 * reachable nodes using a binary min-heap priority queue.
 */
export function dijkstraAll(graph, relations = [], startId, options = {}) {
  if (!graph?.nodes?.has(startId)) {
    return {startId, distances: new Map(), prev: new Map(), adj: new Map()};
  }
  const adj = buildWeightedGraph(graph, relations, options);
  const distances = new Map([[startId, 0]]);
  const prev = new Map();
  const heap = new MinHeap();
  heap.push({id: startId, dist: 0});

  while (heap.size > 0) {
    const {id: current, dist} = heap.pop();
    if (dist > (distances.get(current) ?? Infinity)) continue;
    if (options.targetId && current === options.targetId) break;

    for (const edge of adj.get(current) ?? []) {
      const candidate = dist + edge.weight;
      if (candidate < (distances.get(edge.to) ?? Infinity)) {
        distances.set(edge.to, candidate);
        prev.set(edge.to, {from: current, kind: edge.kind, weight: edge.weight, label: edge.label});
        heap.push({id: edge.to, dist: candidate});
      }
    }
  }

  return {startId, distances, prev, adj};
}

/**
 * Find the minimum-cost path between startId and goalId using Dijkstra's algorithm.
 */
export function dijkstraShortestPath(graph, relations = [], startId, goalId, options = {}) {
  if (!graph?.nodes?.has(startId) || !graph?.nodes?.has(goalId)) {
    return {found: false, startId, goalId, reason: 'Start or target node is missing from graph.'};
  }
  if (startId === goalId) {
    return {found: true, startId, goalId, totalCost: 0, hops: 0, path: [startId], steps: []};
  }
  const {distances, prev} = dijkstraAll(graph, relations, startId, {...options, targetId: goalId});
  if (!distances.has(goalId)) {
    return {found: false, startId, goalId, reason: 'No connected route between these nodes under current edges.'};
  }
  const path = [];
  const steps = [];
  let cursor = goalId;
  while (cursor && cursor !== startId) {
    path.push(cursor);
    const link = prev.get(cursor);
    if (!link) break;
    steps.push({from: link.from, to: cursor, kind: link.kind, weight: Number(link.weight.toFixed(2)), label: link.label});
    cursor = link.from;
  }
  path.push(startId);
  path.reverse();
  steps.reverse();
  return {
    found: true,
    startId,
    goalId,
    totalCost: Number(distances.get(goalId).toFixed(2)),
    hops: steps.length,
    path,
    steps
  };
}

/**
 * Recommend the closest high-value actionable target nodes reachable from startId
 * ordered by ascending Dijkstra total path cost.
 */
export function recommendNextTargets(graph, relations = [], startId, limit = 4, options = {}) {
  if (!graph?.nodes?.has(startId)) return [];
  const {distances, prev} = dijkstraAll(graph, relations, startId, options);
  const candidates = [];
  for (const [id, cost] of distances) {
    if (id === startId || id === 'root' || cost <= 0) continue;
    const node = graph.nodes.get(id);
    if (!node || node.done) continue;
    const isActionableLeaf = node.type === 'task' || Boolean(node.evidence?.sources?.length);
    if (!isActionableLeaf) continue;
    const step = prev.get(id);
    candidates.push({
      id,
      title: node.title,
      cost: Number(cost.toFixed(2)),
      viaKind: step?.kind ?? 'branch'
    });
  }
  candidates.sort((a, b) => a.cost - b.cost || a.title.localeCompare(b.title));
  return candidates.slice(0, limit);
}
