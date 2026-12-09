export const normalize = (value = '') => String(value ?? '').normalize('NFKC').toLocaleLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const groupsByProject = {
  'Catch-up radar':'radar',
  'Hackathons':'hackathons',
  'Open source contributions':'open-source',
  'Bug bounty':'bug-bounty',
  'DSA & college academics':'study',
  'Twitter / LinkedIn programs':'twitter-linkedin',
  'Niche & pro programs':'niche-pro',
  'Personal':'inbox'
};

export function makeGraph(state = {}) {
  const nodes = new Map([['root',{id:'root',title:'Dayboard',type:'root'}]]);
  const children = new Map();
  for (const group of state.groups ?? []) if (group?.id) nodes.set(group.id,{...group,type:'group'});
  for (const task of state.tasks ?? []) if (task?.id) nodes.set(task.id,{...task,type:'task',parent:state.parents?.[task.id] ?? groupsByProject[task.project] ?? 'inbox'});
  for (const node of nodes.values()) {
    if (node.type === 'root') continue;
    if (!nodes.has(node.parent) || node.parent === node.id) node.parent = groupsByProject[node.project] ?? 'inbox';
    if (node.parent === node.id) node.parent = 'root';
    if (!children.has(node.parent)) children.set(node.parent,[]);
    children.get(node.parent).push(node.id);
  }
  return {nodes,children};
}

function identify(title, graph, preferredParent) {
  const term = normalize(title);
  const matches = [...graph.nodes.values()].filter(node => normalize(node.title) === term);
  const siblings = matches.filter(node => node.parent === preferredParent);
  if (siblings.length === 1) return siblings[0].id;
  return matches.length === 1 ? matches[0].id : null;
}

function suggestedParent(title, graph, target) {
  if (target && graph.nodes.has(target) && target !== 'root') return target;
  const text = ' ' + normalize(title) + ' ';
  const matches = new Set();
  for (const node of graph.nodes.values()) {
    if (node.type !== 'group' || node.id === 'inbox') continue;
    const name = normalize(node.title);
    if (name.length > 2 && text.includes(' ' + name + ' ')) matches.add(node.id);
  }
  if (/\b(?:gsoc|google summer of code)\b/.test(text)) matches.add('program-0');
  if (/\b(?:sob|summer of bitcoin)\b/.test(text)) matches.add('program-1');
  if (/\b(?:mlh|mlh fellowship)\b/.test(text)) matches.add('program-2');
  if (/\b(?:outreachy)\b/.test(text)) matches.add('program-3');
  if (/\b(?:lfx|lfx mentorship)\b/.test(text)) matches.add('program-4');
  if (/\b(?:dsa|algorithms)\b/.test(text)) matches.add('dsa');
  if (/\b(?:hackathon|hackathons)\b/.test(text)) matches.add('hackathons');
  for (const id of [...matches]) {
    if ([...matches].some(other => other !== id && ancestors(other,graph).includes(id))) matches.delete(id);
  }
  return matches.size === 1 ? [...matches][0] : 'inbox';
}

export function ancestors(id, graph) {
  const result = [];
  let parent = graph.nodes.get(id)?.parent;
  while (parent && graph.nodes.has(parent) && !result.includes(parent)) {
    result.push(parent);
    parent = graph.nodes.get(parent).parent;
  }
  return result;
}

function splitLine(text) {
  const references = [];
  const stripped = text.replace(/\[\[([^\[\]\n]+)\]\]/g, (full,label,offset,original) => {
    const prefix = original.slice(0,offset);
    references.push({label:label.trim(),kind:/\b(after|depends on)\s*$/i.test(prefix) ? 'after' : 'related'});
    return ' ';
  });
  const depends = /^(.*?)\s+(?:after|depends on)\s+(\S.+)$/i.exec(stripped);
  if (depends && !references.length) {
    references.push({label:depends[2].trim(),kind:'after',natural:true});
    return {title:depends[1].trim(),references,original:stripped.trim()};
  }
  return {title:stripped.replace(/(?:\s+(?:after|depends on|related to|and)|\s*[,;])\s*$/gi,'').replace(/\s{2,}/g,' ').trim(),references,original:stripped.trim()};
}

function ensurePath(parts, state, graph, parent) {
  for (const title of parts) {
    if (!normalize(title)) continue;
    const current = graph.children.get(parent)?.find(id => normalize(graph.nodes.get(id)?.title ?? '') === normalize(title));
    if (current) { parent = current; continue; }
    const group = {id:crypto.randomUUID(),title,parent,project:graph.nodes.get(parent)?.project ?? 'Personal',type:'group'};
    state.groups.push(group);
    graph.nodes.set(group.id,group);
    graph.children.set(parent,[...(graph.children.get(parent) ?? []),group.id]);
    parent = group.id;
  }
  return parent;
}

function cleanTask(text) {
  return text.replace(/^(?:[-*]\s+|\d+[.)]\s+)/,'').replace(/^\[[ xX]\]\s*/,'').trim();
}

export function planCapture(input, state, target = null) {
  const draft = structuredClone(state);
  const graph = makeGraph(draft);
  const stack = [];
  const entries = [];
  const linkOnly = [];
  for (const line of input.split(/\r?\n/)) {
    const text = line.trim();
    if (!text) continue;
    const indent = line.match(/^\s*/)[0].replace(/\t/g,'  ').length;
    while (stack.length && indent <= stack.at(-1).indent) stack.pop();
    const body = cleanTask(text);
    if (!body) continue;
    const done = /^(?:[-*]\s+|\d+[.)]\s+)?\[[xX]\]/.test(text);
    const path = body.split(/(?<!\[)\s+>\s+(?![^\[]*\]\])/).map(part => part.trim());
    let lineText = path.pop();
    if (!lineText) continue;
    let inferredParent = stack.at(-1)?.id ?? target;
    const under = /^(.*?)\s+under\s+(.+)$/i.exec(lineText);
    if (!path.length && under) {
      const known = identify(under[2].replace(/^\[\[|\]\]$/g,''),graph,inferredParent);
      if (known) { inferredParent = known; lineText = under[1]; }
    }
    const parsed = splitLine(lineText);
    if (!normalize(parsed.title)) {
      if (parsed.references.length && inferredParent && graph.nodes.has(inferredParent)) {
        linkOnly.push({id:inferredParent,parent:graph.nodes.get(inferredParent).parent ?? 'root',parsed});
      }
      continue;
    }
    const parent = path.length ? ensurePath(path,draft,graph,stack.at(-1)?.id ?? target ?? 'root') :
      suggestedParent(parsed.title,graph,inferredParent);
    const id = crypto.randomUUID();
    const task = {id,title:parsed.title,project:graph.nodes.get(parent)?.project ?? 'Personal',due:'',done,note:''};
    draft.tasks.push(task);
    draft.parents[id] = parent;
    graph.nodes.set(id,{...task,parent,type:'task'});
    graph.children.set(parent,[...(graph.children.get(parent) ?? []),id]);
    entries.push({id,parent,task,parsed});
    stack.push({id,indent});
  }
  for (const entry of [...entries,...linkOnly]) {
    const {id,task,parent,parsed} = entry;
    for (const reference of parsed.references) {
      const match = identify(reference.label,graph,parent);
      if (reference.natural && task && (!match || match === id)) {
        task.title = parsed.original;
        const targetNode = graph.nodes.get(id);
        if (targetNode) targetNode.title = parsed.original;
        continue;
      }
      if (match !== id) {
        const link = {label:reference.label,kind:reference.kind};
        if (match) link.target = match;
        draft.refs ??= {};
        draft.refs[id] ??= [];
        if (!draft.refs[id].some(existing => existing.target === link.target && normalize(existing.label) === normalize(link.label) && existing.kind === link.kind)) draft.refs[id].push(link);
      }
    }
  }
  return {draft,graph,entries,linksAdded:linkOnly.length};
}

export function getRelations(state, graph) {
  const edges = [];
  for (const [from,links] of Object.entries(state?.refs ?? {})) {
    if (!graph.nodes.has(from) || !Array.isArray(links)) continue;
    for (const link of links) {
      if (!link) continue;
      const target = graph.nodes.has(link.target) ? link.target : identify(link.label,graph,graph.nodes.get(from).parent);
      if (target !== from) edges.push({from,to:target,label:link.label,kind:link.kind});
    }
  }
  return edges;
}
