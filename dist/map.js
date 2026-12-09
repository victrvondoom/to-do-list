import {defaultState, isStateChange, readState, writeState} from './storage.js';
import {ancestors, getRelations, makeGraph, normalize, planCapture} from './capture.js';
import {dijkstraShortestPath, recommendNextTargets} from './graph-path.js';

export function mountMap(container = document, {onOpenSection} = {}) {
  const $ = id => container === document ? document.getElementById(id) : container.querySelector('#' + CSS.escape(id));
  const viewport = $('viewport');
  const nodeLayer = $('nodes');
  const canvas = $('wires');
  const context = canvas.getContext('2d');
  const capture = $('capture');
  const input = $('capture-text');
  let state;
  let graph;
  let relations;
  let selected = 'root';
  let focusBranch = false;
  let target = null;
  let search = '';
  let popupTimeout;
  let points = new Map();
  let view = {x:0,y:0,scale:1};
  let drag = null;
  const collapsed = new Set();
  let pathStart = null;
  let pathGoal = null;
  let pathMode = 'weighted';
  let activePath = null;

  const pathBar = element('div','','pathfinder-bar');
  const pathTitle = element('span','Dijkstra Route','pathfinder-label');
  const pathStartSelect = document.createElement('select');
  pathStartSelect.setAttribute('aria-label','Dijkstra start node');
  const pathGoalSelect = document.createElement('select');
  pathGoalSelect.setAttribute('aria-label','Dijkstra target node');
  const pathModeSelect = document.createElement('select');
  pathModeSelect.setAttribute('aria-label','Dijkstra weight mode');
  for (const [val,label] of [['weighted','Weighted effort'],['hops','Fewest hops']]) {
    const opt = element('option',label);
    opt.value = val;
    pathModeSelect.append(opt);
  }
  pathModeSelect.value = pathMode;
  const runPathBtn = button('Find path',() => solvePath(pathStartSelect.value,pathGoalSelect.value),'quiet path-run');
  const clearPathBtn = button('Clear',() => {
    activePath = null;
    pathGoal = null;
    renderPathSummary();
    renderMap(getMatches());
    draw();
  },'quiet');
  const pathSummary = element('div','','path-summary');
  pathSummary.setAttribute('aria-live','polite');
  const pathControls = element('div','','pathfinder-controls');
  pathControls.append(pathTitle,pathStartSelect,document.createTextNode('→'),pathGoalSelect,pathModeSelect,runPathBtn,clearPathBtn);
  pathBar.append(pathControls,pathSummary);
  if (viewport.parentNode) viewport.parentNode.insertBefore(pathBar,viewport);

  function solvePath(fromId,toId) {
    pathStart = fromId || 'root';
    pathGoal = toId || selected;
    pathStartSelect.value = pathStart;
    pathGoalSelect.value = pathGoal;
    activePath = dijkstraShortestPath(graph,relations,pathStart,pathGoal,{mode:pathMode});
    if (activePath.found) {
      for (const id of activePath.path) {
        for (const parent of ancestors(id,graph)) collapsed.delete(parent);
      }
      renderTree(getMatches());
    }
    renderPathSummary();
    renderMap(getMatches());
    draw();
  }

  function renderPathSummary() {
    pathSummary.replaceChildren();
    if (!activePath) {
      pathSummary.append(element('span','Pick Start & Target or click a node to solve lowest-cost path with Dijkstra.','path-hint'));
      return;
    }
    if (!activePath.found) {
      pathSummary.append(element('span',activePath.reason || 'No route found.','path-hint'));
      return;
    }
    const meta = element('span',`Dijkstra (${pathMode === 'hops' ? 'hops' : 'weighted'}): ${activePath.hops} hops · cost ${activePath.totalCost}`,'path-stat');
    pathSummary.append(meta);
    for (const [idx,id] of activePath.path.entries()) {
      const n = graph.nodes.get(id);
      if (!n) continue;
      if (idx > 0) {
        const st = activePath.steps[idx - 1];
        pathSummary.append(element('span',`─(${st.weight} · ${st.kind})→`,'path-edge-tag'));
      }
      const stepBtn = button(`${idx + 1}. ${n.title}`,() => select(id,true),'path-step');
      pathSummary.append(stepBtn);
    }
  }

  function syncPathSelectors() {
    const prevStart = pathStart ?? (graph.nodes.has(pathStartSelect.value) ? pathStartSelect.value : 'root');
    const prevGoal = pathGoal ?? (graph.nodes.has(pathGoalSelect.value) ? pathGoalSelect.value : selected);
    const items = [...graph.nodes.values()].sort((a,b) => {
      if (a.id === 'root') return -1;
      if (b.id === 'root') return 1;
      return a.title.localeCompare(b.title);
    });
    const fillSelect = (sel,chosen) => {
      sel.replaceChildren();
      for (const node of items) {
        const opt = element('option',node.title);
        opt.value = node.id;
        sel.append(opt);
      }
      sel.value = graph.nodes.has(chosen) ? chosen : 'root';
    };
    fillSelect(pathStartSelect,prevStart);
    fillSelect(pathGoalSelect,prevGoal);
  }

  pathModeSelect.addEventListener('change',() => {
    pathMode = pathModeSelect.value === 'hops' ? 'hops' : 'weighted';
    if (activePath?.found) solvePath(activePath.startId,activePath.goalId);
    else renderDetails();
  });

  try { state = readState(); }
  catch {
    state = defaultState();
    $('storage').textContent = 'Browser storage could not be read.';
  }

  function element(tag,text = '',className = '') {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    return node;
  }

  function button(text,action,className = '') {
    const node = element('button',text,className);
    node.type = 'button';
    node.addEventListener('click',action);
    return node;
  }

  function announce(text) {
    clearTimeout(popupTimeout);
    $('message').textContent = text;
    popupTimeout = setTimeout(() => { $('message').textContent = ''; },4500);
  }

  function getMatches() {
    return new Set([...graph.nodes.values()].filter(node =>
      normalize([node.title,node.project,node.note].filter(Boolean).join(' ')).includes(search)).map(node => node.id));
  }

  function layout() {
    const visible = new Set(graph.nodes.keys());
    if (focusBranch && selected !== 'root') {
      visible.clear();
      for (const node of graph.nodes.values()) {
        if (node.id === selected || ancestors(node.id,graph).includes(selected)) visible.add(node.id);
      }
      for (const edge of relations) {
        if (!edge.to) continue;
        if (edge.from === selected) visible.add(edge.to);
        if (edge.to === selected) visible.add(edge.from);
      }
      for (const id of [...visible]) for (const parent of ancestors(id,graph)) visible.add(parent);
    }
    const kids = id => (graph.children.get(id) ?? []).filter(child => visible.has(child));
    const depthCounts = [1];
    function count(id,depth) {
      for (const next of kids(id)) {
        depthCounts[depth] = (depthCounts[depth] ?? 0) + 1;
        count(next,depth + 1);
      }
    }
    count('root',1);
    let radius = 0;
    const rings = depthCounts.map((count,depth) => {
      if (depth) radius = Math.max(radius + 135, count * 25);
      return radius;
    });
    const positions = new Map([['root',{x:0,y:0}]]);
    function positionChildren(id,depth,center,angleRange) {
      const ids = kids(id);
      const step = ids.length ? angleRange / ids.length : 0;
      for (const [index,child] of ids.entries()) {
        const angle = center + (index - (ids.length - 1) / 2) * step;
        positions.set(child,{x:Math.cos(angle) * rings[depth],y:Math.sin(angle) * rings[depth] * .76});
        positionChildren(child,depth + 1,angle,step * .88);
      }
    }
    const spread = Math.PI * 2;
    const rootCount = kids('root').length;
    positionChildren('root',1,Math.PI + (rootCount - 1) * spread / Math.max(2 * rootCount,1),spread);
    return positions;
  }

  function fitMap() {
    const width = viewport.clientWidth;
    const height = viewport.clientHeight;
    if (!width || !height || !points.size) return;
    const values = [...points.values()];
    const minX = Math.min(...values.map(point => point.x)) - 92;
    const maxX = Math.max(...values.map(point => point.x)) + 92;
    const minY = Math.min(...values.map(point => point.y)) - 44;
    const maxY = Math.max(...values.map(point => point.y)) + 58;
    const scale = Math.min(1.24,width / (maxX - minX),height / (maxY - minY));
    view = {scale,x:width / 2 - (minX + maxX) * scale / 2,y:height / 2 - (minY + maxY) * scale / 2};
    draw();
  }

  function draw() {
    const width = viewport.clientWidth;
    const height = viewport.clientHeight;
    if (!width || !height) return;
    const pixelRatio = Math.min(devicePixelRatio,2);
    if (canvas.width !== Math.round(width * pixelRatio) || canvas.height !== Math.round(height * pixelRatio)) {
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
    }
    nodeLayer.style.transform = 'translate(' + view.x + 'px,' + view.y + 'px) scale(' + view.scale + ')';
    if (!context) return;
    context.setTransform(pixelRatio,0,0,pixelRatio,0,0);
    context.clearRect(0,0,width,height);
    context.fillStyle = '#b2a3d540';
    const grid = Math.max(16,23 * view.scale);
    for (let x = ((view.x % grid) + grid) % grid; x < width; x += grid) {
      for (let y = ((view.y % grid) + grid) % grid; y < height; y += grid) context.fillRect(x,y,1.1,1.1);
    }
    context.translate(view.x,view.y);
    context.scale(view.scale,view.scale);
    function wire(from,to,isRelation) {
      if (!points.has(from) || !points.has(to)) return;
      const a = points.get(from);
      const b = points.get(to);
      const active = from === selected || to === selected;
      context.strokeStyle = isRelation ? (active ? '#78f5e2' : '#64d9d0ba') : (active ? '#c3aaff' : '#a78af878');
      context.lineWidth = (active ? 2 : 1.25) / view.scale;
      context.setLineDash(isRelation ? [5 / view.scale,5 / view.scale] : []);
      context.beginPath();
      context.moveTo(a.x,a.y);
      if (isRelation) {
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        context.quadraticCurveTo((a.x + b.x) / 2 + dy * .22,(a.y + b.y) / 2 - dx * .22,b.x,b.y);
      } else context.lineTo(b.x,b.y);
      context.stroke();
    }
    for (const node of graph.nodes.values()) if (node.parent) wire(node.parent,node.id,false);
    for (const edge of relations) if (edge.to) wire(edge.from,edge.to,true);
    if (activePath?.found && activePath.steps.length) {
      context.strokeStyle = '#fbbf24';
      context.fillStyle = '#fbbf24';
      context.lineWidth = 3.2 / view.scale;
      context.setLineDash([]);
      for (const step of activePath.steps) {
        const a = points.get(step.from);
        const b = points.get(step.to);
        if (!a || !b) continue;
        const curved = step.kind === 'related' || step.kind === 'unlock';
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const cx = (a.x + b.x) / 2 + dy * .22;
        const cy = (a.y + b.y) / 2 - dx * .22;
        context.beginPath();
        context.moveTo(a.x,a.y);
        if (curved) context.quadraticCurveTo(cx,cy,b.x,b.y);
        else context.lineTo(b.x,b.y);
        context.stroke();
        const tx = curved ? .25 * a.x + .5 * cx + .25 * b.x : (a.x + b.x) / 2;
        const ty = curved ? .25 * a.y + .5 * cy + .25 * b.y : (a.y + b.y) / 2;
        const ang = curved ? Math.atan2(b.y - cy,b.x - cx) : Math.atan2(dy,dx);
        const r = 6 / view.scale;
        context.beginPath();
        context.moveTo(tx + Math.cos(ang) * r,ty + Math.sin(ang) * r);
        context.lineTo(tx + Math.cos(ang + 2.45) * r,ty + Math.sin(ang + 2.45) * r);
        context.lineTo(tx + Math.cos(ang - 2.45) * r,ty + Math.sin(ang - 2.45) * r);
        context.fill();
      }
    }
  }

  function renderMap(matches) {
    const active = document.activeElement?.dataset.mapNode;
    const pathIndex = new Map((activePath?.found ? activePath.path : []).map((id,idx) => [id,idx + 1]));
    const hasPath = pathIndex.size > 0;
    const fragment = document.createDocumentFragment();
    for (const [id,point] of points) {
      const node = graph.nodes.get(id);
      const item = button('',() => select(id,false),'node ' + node.type);
      const stepNum = pathIndex.get(id);
      item.classList.toggle('selected',id === selected);
      item.classList.toggle('complete',Boolean(node.done));
      item.classList.toggle('path-node',Boolean(stepNum));
      item.classList.toggle('match',Boolean(search && matches.has(id)));
      item.classList.toggle('dim',Boolean((search && !matches.has(id) && id !== selected) || (hasPath && !search && !stepNum && id !== selected)));
      item.dataset.mapNode = id;
      if (stepNum) item.dataset.pathStep = String(stepNum);
      item.setAttribute('aria-pressed',String(id === selected));
      item.setAttribute('aria-label',node.title + (stepNum ? `, path step ${stepNum}` : '') + (node.done ? ', completed' : ''));
      item.title = node.title;
      item.style.left = point.x + 'px';
      item.style.top = point.y + 'px';
      const dot = element('span',stepNum ? String(stepNum) : node.done ? '✓' : node.type === 'root' ? '◇' : '','node-dot');
      dot.setAttribute('aria-hidden','true');
      item.append(dot,element('span',node.title,'node-label'));
      fragment.append(item);
    }
    nodeLayer.replaceChildren(fragment);
    if (active) nodeLayer.querySelector('[data-map-node="' + CSS.escape(active) + '"]')?.focus({preventScroll:true});
  }

  function renderTree(matches) {
    const tree = $('tree');
    const active = document.activeElement?.dataset.treeControl;
    const shown = new Set(matches);
    if (search) for (const id of matches) for (const parent of ancestors(id,graph)) shown.add(parent);
    function subtree(id) {
      const node = graph.nodes.get(id);
      const listItem = element('li');
      const row = element('div','','tree-row');
      const kids = (graph.children.get(id) ?? []).filter(child => !search || shown.has(child));
      const expanded = Boolean(search) || !collapsed.has(id);
      if (kids.length) {
        const toggle = button(expanded ? '▾' : '▸',() => {
          if (collapsed.has(id)) collapsed.delete(id);
          else collapsed.add(id);
          renderTree(matches);
        },'toggle');
        toggle.setAttribute('aria-label',(expanded ? 'Collapse ' : 'Expand ') + node.title);
        toggle.setAttribute('aria-expanded',String(expanded));
        toggle.disabled = Boolean(search);
        toggle.dataset.treeControl = 'toggle-' + id;
        row.append(toggle);
      } else row.append(element('span','','spacer'));
      const link = button((node.done ? '✓ ' : '') + node.title,() => select(id,true),'node-link');
      link.dataset.treeControl = id;
      link.classList.toggle('match',Boolean(search && matches.has(id)));
      link.classList.toggle('complete',Boolean(node.done));
      if (id === selected) link.setAttribute('aria-current','true');
      row.append(link);
      listItem.append(row);
      if (kids.length && expanded) {
        const list = element('ul','','tree-list');
        for (const child of kids) list.append(subtree(child));
        listItem.append(list);
      }
      return listItem;
    }
    if (search && !matches.size) tree.replaceChildren(element('p','No matching nodes.','tree-empty'));
    else {
      const list = element('ul','','tree-list');
      list.append(subtree('root'));
      tree.replaceChildren(list);
    }
    if (active) tree.querySelector('[data-tree-control="' + CSS.escape(active) + '"]')?.focus({preventScroll:true});
    $('collapse').disabled = Boolean(search);
    $('collapse').textContent = collapsed.size ? 'Expand all' : 'Collapse all';
  }

  function renderDetails() {
    const node = graph.nodes.get(selected);
    if (!node) return;
    const panel = $('inspector');
    const fragments = [element('p',node.type === 'root' ? 'Workspace' : node.type === 'group' ? (node.parent === 'root' ? 'Project' : 'Branch') : 'Task','detail-type'),element('h3',node.title)];
    if (node.type === 'task') {
      const check = document.createElement('input');
      check.type = 'checkbox';
      check.checked = node.done;
      const label = element('label','','detail-status');
      label.append(check,document.createTextNode(' Mark complete'));
      check.addEventListener('change',() => {
        state.tasks = state.tasks.map(task => task.id === node.id ? {...task,done:check.checked} : task);
        persist(check.checked ? 'Task completed.' : 'Task reopened.');
        panel.querySelector('input[type=checkbox]')?.focus();
      });
      fragments.push(label);
      const editForm = element('form','','detail-edit');
      const titleInput = document.createElement('input');
      titleInput.type = 'text';
      titleInput.required = true;
      titleInput.value = node.title;
      titleInput.setAttribute('aria-label','Task title');
      const dueInput = document.createElement('input');
      dueInput.type = 'date';
      dueInput.value = node.due || '';
      dueInput.setAttribute('aria-label','Due date');
      const noteInput = document.createElement('textarea');
      noteInput.rows = 2;
      noteInput.placeholder = 'Notes…';
      noteInput.value = node.note || '';
      noteInput.setAttribute('aria-label','Task notes');
      const formActions = element('div','','detail-edit-actions');
      const saveBtn = element('button','Save changes','quiet');
      saveBtn.type = 'submit';
      const deleteBtn = button('Delete task',() => {
        const children = graph.children.get(node.id) ?? [];
        for (const childId of children) {
          if (state.parents[childId]) state.parents[childId] = node.parent;
          state.groups = state.groups.map(group => group.id === childId ? {...group,parent:node.parent} : group);
        }
        state.tasks = state.tasks.filter(task => task.id !== node.id);
        delete state.parents[node.id];
        delete state.refs[node.id];
        for (const [fromId,links] of Object.entries(state.refs)) {
          state.refs[fromId] = links.filter(link => link.target !== node.id);
        }
        selected = node.parent || 'root';
        persist('Task deleted.');
      },'quiet danger');
      formActions.append(saveBtn,deleteBtn);
      editForm.append(titleInput,dueInput,noteInput,formActions);
      editForm.addEventListener('submit',event => {
        event.preventDefault();
        const nextTitle = titleInput.value.trim();
        if (!nextTitle) return;
        state.tasks = state.tasks.map(task => task.id === node.id ? {...task,title:nextTitle,due:dueInput.value,note:noteInput.value.trim()} : task);
        persist('Task updated.');
      });
      fragments.push(editForm);
    }
    function section(title,links) {
      if (!links.length) return;
      fragments.push(element('h4',title));
      const sectionLinks = element('div','','links');
      for (const {id,caption,label} of links) {
        if (!id) { sectionLinks.append(element('span',label + ' · waiting for a matching node','detail-note')); continue; }
        const targetNode = graph.nodes.get(id);
        if (!targetNode) continue;
        const item = button(targetNode.title,() => select(id,true));
        if (caption) item.append(element('small',caption));
        sectionLinks.append(item);
      }
      fragments.push(sectionLinks);
    }
    if (node.parent) section('Parent',[{id:node.parent}]);
    section('Children',(graph.children.get(node.id) ?? []).map(id => ({id})));
    section('Links',relations.filter(edge => edge.from === node.id).map(edge => ({id:edge.to,label:edge.label,caption:edge.kind === 'after' ? 'Depends on' : 'Related'})));
    section('Backlinks',relations.filter(edge => edge.to === node.id).map(edge => ({id:edge.from,caption:edge.kind === 'after' ? 'Depends on this task' : 'Related'})));
    if (node.evidence) {
      const ev = node.evidence;
      const box = element('div','','detail-evidence');
      if (ev.type || ev.checked) {
        box.append(element('p',(ev.type ?? 'Record') + (ev.verified === false ? ' · Unverified note' : ev.checked ? ' · Checked ' + ev.checked : ''),'detail-note'));
      }
      if (ev.reward) box.append(element('p','Reward / scope: ' + ev.reward,'detail-note'));
      if (ev.cadence) box.append(element('p','Timeline: ' + ev.cadence,'detail-note'));
      if (ev.eligibility) box.append(element('p','Eligibility: ' + ev.eligibility,'detail-note'));
      if (ev.summary) box.append(element('p',ev.summary,'detail-note'));
      if (ev.sources?.length) {
        box.append(element('h4','Verified sources'));
        const srcLinks = element('div','','links');
        for (const src of ev.sources) {
          const anchor = element('a',src.label || src.url,'quiet detail-action');
          anchor.href = src.url;
          anchor.target = '_blank';
          anchor.rel = 'noopener noreferrer';
          srcLinks.append(anchor);
        }
        box.append(srcLinks);
      }
      fragments.push(box);
    }
    if (node.id !== 'root') {
      const pathActions = element('div','','detail-edit-actions');
      pathActions.append(
        button('Dijkstra: Set Start',() => {
          pathStart = node.id;
          pathStartSelect.value = node.id;
          if (pathGoal && pathGoal !== node.id) solvePath(node.id,pathGoal);
          else renderDetails();
        },'quiet'),
        button('Shortest Path Here',() => solvePath(pathStart || 'root',node.id),'quiet path-run')
      );
      fragments.push(pathActions);
    }
    const recommendations = recommendNextTargets(graph,relations,node.id,4,{mode:pathMode});
    if (recommendations.length) {
      fragments.push(element('h4','Closest next targets (Dijkstra)'));
      const recLinks = element('div','','links');
      for (const rec of recommendations) {
        const recBtn = button(rec.title,() => { solvePath(node.id,rec.id); select(rec.id,true); });
        recBtn.append(element('small',`cost ${rec.cost} · via ${rec.viaKind}`));
        recLinks.append(recBtn);
      }
      fragments.push(recLinks);
    }
    if (node.url) {
      if (onOpenSection) {
        fragments.push(button('Open dashboard section',() => onOpenSection(node.url),'quiet detail-action'));
      } else {
        const link = element('a','Open dashboard section','quiet detail-action');
        link.href = node.url;
        fragments.push(link);
      }
    }
    if (node.id !== 'root') fragments.push(button('＋ Capture under this node',() => openCapture(node.id),'quiet detail-action'));
    panel.replaceChildren(...fragments);
  }

  function refresh({fit = false} = {}) {
    graph = makeGraph(state);
    if (!graph.nodes.has(selected)) selected = 'root';
    relations = getRelations(state,graph);
    syncPathSelectors();
    if (activePath?.found) {
      activePath = dijkstraShortestPath(graph,relations,activePath.startId,activePath.goalId,{mode:pathMode});
    }
    points = layout();
    const matches = getMatches();
    renderTree(matches);
    renderPathSummary();
    renderMap(matches);
    renderDetails();
    $('focus').setAttribute('aria-pressed',String(focusBranch));
    $('focus').disabled = selected === 'root';
    if (fit) fitMap();
    else draw();
  }

  function select(id,recenter) {
    selected = id;
    if (id === 'root') focusBranch = false;
    for (const parent of ancestors(id,graph)) collapsed.delete(parent);
    refresh({fit:focusBranch});
    if (recenter && !focusBranch && points.has(id)) {
      const point = points.get(id);
      const x = view.x + view.scale * point.x;
      const y = view.y + view.scale * point.y;
      if (x < 70 || x > viewport.clientWidth - 70 || y < 35 || y > viewport.clientHeight - 55) {
        view.x = viewport.clientWidth / 2 - view.scale * point.x;
        view.y = viewport.clientHeight / 2 - view.scale * point.y;
        draw();
      }
    }
  }

  function zoom(rate,x = viewport.clientWidth / 2,y = viewport.clientHeight / 2) {
    const scale = Math.max(Math.min(.18,view.scale),Math.min(3,view.scale * rate));
    const change = scale / view.scale;
    view = {scale,x:x - (x - view.x) * change,y:y - (y - view.y) * change};
    draw();
  }

  function persist(message,fit = false) {
    try {
      writeState(state);
      $('storage').textContent = 'Changes stay in this browser.';
      announce(message);
    } catch {
      $('storage').textContent = 'Browser storage is unavailable. Changes may be lost on reload.';
      announce(message + ' Changes are temporary.');
    }
    refresh({fit});
  }

  function openCapture(parent = null) {
    target = parent;
    input.value = '';
    $('capture-error').textContent = '';
    $('route').textContent = parent ? 'Adding under ' + (graph.nodes.get(parent)?.title ?? 'Workspace') : 'Destination is detected from your text.';
    capture.showModal();
    input.focus();
  }

  $('open-capture').addEventListener('click',() => openCapture());
  $('close-capture').addEventListener('click',() => capture.close());
  input.addEventListener('input',() => {
    $('capture-error').textContent = '';
    const first = input.value.split(/\r?\n/).find(line => line.trim());
    const preview = first ? planCapture(first,state,target) : null;
    const entry = preview?.entries[0];
    $('route').textContent = entry ? 'First task goes under ' + (preview.graph.nodes.get(entry.parent)?.title ?? 'Inbox') : 'Destination is detected from your text.';
  });
  $('capture-form').addEventListener('submit',event => {
    event.preventDefault();
    const result = planCapture(input.value,state,target);
    if (!result.entries.length && !result.linksAdded) {
      $('capture-error').textContent = 'Add at least one task with a name.';
      return;
    }
    state = result.draft;
    if (result.entries.length) selected = result.entries[0].id;
    else if (target && result.graph.nodes.has(target)) selected = target;
    for (const parent of ancestors(selected,result.graph)) collapsed.delete(parent);
    search = '';
    $('search').value = '';
    focusBranch = false;
    capture.close();
    const noteText = !result.entries.length ? 'Relation added.' :
      result.entries.length === 1 ? 'Task added under ' + (result.graph.nodes.get(result.entries[0].parent)?.title ?? 'Inbox') + '.' :
      result.entries.length + ' tasks added to the map.';
    persist(noteText,true);
  });

  $('search').addEventListener('input',event => {
    search = normalize(event.target.value);
    const matches = getMatches();
    renderTree(matches);
    renderMap(matches);
  });
  $('collapse').addEventListener('click',() => {
    if (collapsed.size) collapsed.clear();
    else for (const [id,children] of graph.children) if (id !== 'root' && children.length) collapsed.add(id);
    renderTree(getMatches());
  });
  $('focus').addEventListener('click',() => {
    focusBranch = !focusBranch;
    refresh({fit:true});
  });
  $('fit').addEventListener('click',fitMap);
  $('in').addEventListener('click',() => zoom(1.25));
  $('out').addEventListener('click',() => zoom(.8));
  viewport.addEventListener('wheel',event => {
    event.preventDefault();
    const rect = viewport.getBoundingClientRect();
    zoom(event.deltaY < 0 ? 1.12 : .89,event.clientX - rect.left,event.clientY - rect.top);
  },{passive:false});
  viewport.addEventListener('pointerdown',event => {
    if (event.button !== 0 || event.target.closest('button')) return;
    drag = {pointer:event.pointerId,x:event.clientX,y:event.clientY};
    viewport.setPointerCapture(event.pointerId);
    viewport.classList.add('dragging');
  });
  viewport.addEventListener('pointermove',event => {
    if (drag?.pointer !== event.pointerId) return;
    view.x += event.clientX - drag.x;
    view.y += event.clientY - drag.y;
    drag.x = event.clientX;
    drag.y = event.clientY;
    draw();
  });
  viewport.addEventListener('lostpointercapture',() => {
    drag = null;
    viewport.classList.remove('dragging');
  });
  viewport.addEventListener('keydown',event => {
    const move = {ArrowLeft:[30,0],ArrowRight:[-30,0],ArrowUp:[0,30],ArrowDown:[0,-30]}[event.key];
    if (!move || event.target !== viewport) return;
    event.preventDefault();
    view.x += move[0];
    view.y += move[1];
    draw();
  });
  new ResizeObserver(fitMap).observe(viewport);
  const storageHandler = event => {
    if (!viewport.isConnected) { window.removeEventListener('storage',storageHandler); return; }
    if (!isStateChange(event)) return;
    try {
      state = readState();
      refresh({fit:true});
    } catch { announce('Browser storage could not be read.'); }
  };
  window.addEventListener('storage',storageHandler);
  refresh({fit:true});

  if (new URLSearchParams(location.search).get('capture') === '1') {
    history.replaceState(null,'',location.pathname);
    openCapture();
  }
}

if (typeof document !== 'undefined' && document.getElementById('viewport')) {
  mountMap(document);
}
