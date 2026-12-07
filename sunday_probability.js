import {
  SUNDAY_STUDENTS,
  AVATAR_CATALOG,
  ADVENTURE_WORLDS,
  TEAM_PALETTE,
  SUNDAY_SPRITES,
  SAMPLE_SIMPLE_POINTS,
  computeSimpleLeaderboard,
  computeTeamLeaderboard,
  calculateSundayMountainPositions,
  calculateTeamWorldPositions,
  createDefaultTeams,
  assignBalancedTeams,
  parseStudentNames,
  encodeClassSharePayload,
  decodeClassSharePayload,
} from './sunday_probability_logic.js';

const IS_HUB_MODE = Boolean(
  typeof window !== 'undefined' &&
    (window.DA_HUB_MODE ||
      (typeof window.location !== 'undefined' &&
        new URLSearchParams(window.location.search).get('hub') === '1'))
);
const HUB_STORAGE_KEY = IS_HUB_MODE ? 'da_tutor_hub_simple_v3' : 'da_arena_simple_v3';
const LEGACY_V2_KEY = IS_HUB_MODE ? 'da_tutor_hub_v2' : 'da_classroom_hub_v2';
const LEGACY_V1_KEY = 'da_sunday_prob_v1';

const DEMO_HUB_STUDENT_SPECS = [
  { id: 'dh01', name: 'Maya Patel', avatarId: 'unicorn' },
  { id: 'dh02', name: 'Liam Chen', avatarId: 'wolf_pup' },
  { id: 'dh03', name: 'Zoe Alvarez', avatarId: 'bunny' },
  { id: 'dh04', name: 'Noah Kim', avatarId: 'arctic_fox' },
  { id: 'dh05', name: 'Chloe Tan', avatarId: 'otter' },
  { id: 'dh06', name: 'Ethan Brooks', avatarId: 'panda' },
  { id: 'dh07', name: 'Lily Zhang', avatarId: 'koala' },
  { id: 'dh08', name: 'Lucas Rossi', avatarId: 'corgi' },
];

const DEMO_SIMPLE_POINTS = {
  dh01: 22,
  dh02: 20,
  dh03: 18,
  dh04: 24,
  dh05: 14,
  dh06: 19,
  dh07: 16,
  dh08: 15,
};

// --- Gentle Web Audio Sound Effects ---
class ClassroomAudio {
  constructor() {
    this.ctx = null;
  }
  ensure() {
    if (!state?.soundEnabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }
  playTone(freqStart, freqEnd, dur = 0.08, type = 'sine', vol = 0.09) {
    const ctx = this.ensure();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freqStart, now);
      osc.frequency.exponentialRampToValueAtTime(freqEnd, now + dur);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur);
    } catch {}
  }
  blip() { this.playTone(540, 860, 0.07, 'sine', 0.07); }
  chime() {
    [523.25, 659.25, 783.99].forEach((f, i) => {
      setTimeout(() => this.playTone(f, f * 1.02, 0.14, 'triangle', 0.09), i * 65);
    });
  }
  xpGain() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      setTimeout(() => this.playTone(f, f * 1.02, 0.13, 'sine', 0.1), i * 50);
    });
  }
  fanfare() {
    [[523.25, 659.25], [659.25, 783.99], [783.99, 1046.5]].forEach(([f1, f2], i) => {
      setTimeout(() => {
        this.playTone(f1, f1, 0.2, 'triangle', 0.09);
        this.playTone(f2, f2, 0.2, 'sine', 0.08);
      }, i * 105);
    });
  }
}

const sfx = new ClassroomAudio();

function avatarMetaFor(pathOrId) {
  if (pathOrId === 'avatars/animal_deer.webp') {
    return AVATAR_CATALOG.find(a => a.id === 'deer') || AVATAR_CATALOG[0];
  }
  return AVATAR_CATALOG.find(a => a.avatar === pathOrId || a.id === pathOrId) || AVATAR_CATALOG[0];
}

function makeAvatarFields(avatarPathOrIdx) {
  const meta = typeof avatarPathOrIdx === 'number'
    ? AVATAR_CATALOG[avatarPathOrIdx % AVATAR_CATALOG.length]
    : avatarMetaFor(avatarPathOrIdx);
  return {
    avatar: meta.avatar,
    spriteCls: meta.spriteCls,
    spriteSheet: meta.spriteSheet,
  };
}

const DEMO_HUB_STUDENTS = DEMO_HUB_STUDENT_SPECS.map(s => ({
  id: s.id,
  name: s.name,
  ...makeAvatarFields(s.avatarId),
}));

function createClassRecord({
  id = `cls_${Date.now()}`,
  className = 'My Class',
  worldId = 'mountain',
  mode = 'students',
  view = 'world',
  teamScoringMode = 'average',
  students = [],
  teams = null,
  studentTeams = null,
  points = null,
  attendance = null,
  soundEnabled = true,
  activeTab = 'tab-leaderboard',
} = {}) {
  const cleanStudents = students.map((s, idx) => ({
    id: s.id || `st_${idx + 1}_${Math.random().toString(36).slice(2, 6)}`,
    name: String(s.name || `Student ${idx + 1}`).trim(),
    ...makeAvatarFields(s.avatar ?? idx),
  }));

  const cleanTeams = (Array.isArray(teams) && teams.length >= 2 ? teams : createDefaultTeams(4)).map((t, idx) => ({
    id: t.id || `t${idx + 1}`,
    name: String(t.name || `Team ${idx + 1}`),
    icon: t.icon || TEAM_PALETTE[idx % TEAM_PALETTE.length].icon,
    color: t.color || TEAM_PALETTE[idx % TEAM_PALETTE.length].color,
  }));

  const autoTeams = assignBalancedTeams(cleanStudents, cleanTeams);
  const validTeamIds = new Set(cleanTeams.map(t => t.id));
  const cleanTeamMap = {};
  const cleanPoints = {};
  const cleanAttendance = {};

  cleanStudents.forEach((s, idx) => {
    const tId = studentTeams?.[s.id];
    cleanTeamMap[s.id] = validTeamIds.has(tId) ? tId : (autoTeams[s.id] || cleanTeams[idx % cleanTeams.length].id);
    cleanPoints[s.id] = Math.max(0, Math.round(Number(points?.[s.id]) || 0));
    cleanAttendance[s.id] = attendance?.[s.id] !== false;
  });

  return {
    id,
    className: String(className || 'Classroom').trim(),
    worldId: ADVENTURE_WORLDS.some(w => w.id === worldId) ? worldId : 'mountain',
    mode: mode === 'teams' ? 'teams' : 'students',
    view: view === 'ranks' ? 'ranks' : 'world',
    teamScoringMode: teamScoringMode === 'total' ? 'total' : 'average',
    students: cleanStudents,
    teams: cleanTeams,
    studentTeams: cleanTeamMap,
    points: cleanPoints,
    attendance: cleanAttendance,
    selectedId: null,
    selectedTeamId: null,
    soundEnabled: typeof soundEnabled === 'boolean' ? soundEnabled : true,
    activeTab: activeTab === 'tab-points' ? 'tab-points' : 'tab-leaderboard',
  };
}

function createSundayDefaultClass() {
  return createClassRecord({
    id: 'sunday-y10-prob',
    className: 'Year 10 Probability · Sunday',
    worldId: 'mountain',
    students: SUNDAY_STUDENTS,
  });
}

function createHubEmptyClass() {
  return createClassRecord({
    id: 'hub-welcome',
    className: 'DA Tuition Arena',
    worldId: 'mountain',
    students: [],
  });
}

function createDemoHubClass() {
  return createClassRecord({
    id: `demo_${Date.now()}`,
    className: 'Sample Workshop Class',
    worldId: 'island',
    students: DEMO_HUB_STUDENTS,
    points: DEMO_SIMPLE_POINTS,
  });
}

function sumLegacyScoreObj(obj) {
  if (!obj || typeof obj !== 'object') return 0;
  if (typeof obj.total === 'number') return obj.total;
  return Object.values(obj).reduce((sum, v) => sum + (Number(v) || 0), 0);
}

function migrateLegacyV2Class(cid, cls) {
  const pts = {};
  (cls.students || []).forEach(s => {
    pts[s.id] = sumLegacyScoreObj(cls.practiceScores?.[s.id]);
  });
  return createClassRecord({
    id: cid,
    className: cls.className || 'Class',
    worldId: cls.worldId || 'mountain',
    mode: cls.leaderboardMode === 'teams' ? 'teams' : 'students',
    view: cls.leaderboardView === 'ladder' ? 'ranks' : 'world',
    teamScoringMode: cls.teamScoringMode === 'total' ? 'total' : 'average',
    students: cls.students || [],
    teams: cls.teams,
    studentTeams: cls.studentTeams,
    points: pts,
    attendance: cls.attendance,
    soundEnabled: cls.soundEnabled,
  });
}

function loadHub() {
  const defaultHub = IS_HUB_MODE
    ? { version: 3, activeClassId: 'hub-welcome', classes: { 'hub-welcome': createHubEmptyClass() } }
    : { version: 3, activeClassId: 'sunday-y10-prob', classes: { 'sunday-y10-prob': createSundayDefaultClass() } };

  try {
    const raw = localStorage.getItem(HUB_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed?.classes && typeof parsed.classes === 'object') {
        const classes = {};
        Object.entries(parsed.classes).forEach(([cid, obj]) => {
          classes[cid] = createClassRecord({ ...obj, id: cid });
        });
        const ids = Object.keys(classes);
        if (ids.length > 0) {
          const activeId = classes[parsed.activeClassId] ? parsed.activeClassId : ids[0];
          return { version: 3, activeClassId: activeId, classes };
        }
      }
    }

    const v2Raw = localStorage.getItem(LEGACY_V2_KEY);
    if (v2Raw) {
      const parsedV2 = JSON.parse(v2Raw);
      if (parsedV2?.classes && typeof parsedV2.classes === 'object') {
        const classes = {};
        Object.entries(parsedV2.classes).forEach(([cid, obj]) => {
          classes[cid] = migrateLegacyV2Class(cid, obj);
        });
        const ids = Object.keys(classes);
        if (ids.length > 0) {
          const activeId = classes[parsedV2.activeClassId] ? parsedV2.activeClassId : ids[0];
          return { version: 3, activeClassId: activeId, classes };
        }
      }
    }

    if (!IS_HUB_MODE) {
      const v1Raw = localStorage.getItem(LEGACY_V1_KEY);
      if (v1Raw) {
        const v1 = JSON.parse(v1Raw);
        const pts = {};
        SUNDAY_STUDENTS.forEach(s => {
          pts[s.id] = sumLegacyScoreObj(v1.practiceScores?.[s.id]);
        });
        const sun = createClassRecord({
          id: 'sunday-y10-prob',
          className: 'Year 10 Probability · Sunday',
          students: SUNDAY_STUDENTS,
          points: pts,
          attendance: v1.attendance || {},
          soundEnabled: typeof v1.soundEnabled === 'boolean' ? v1.soundEnabled : true,
        });
        return { version: 3, activeClassId: sun.id, classes: { [sun.id]: sun } };
      }
    }
    return defaultHub;
  } catch {
    return defaultHub;
  }
}

let hub = loadHub();
let state = hub.classes[hub.activeClassId] || Object.values(hub.classes)[0];

function pruneEmptyHubWelcome() {
  if (hub.classes['hub-welcome'] && (hub.classes['hub-welcome'].students || []).length === 0) {
    delete hub.classes['hub-welcome'];
  }
}

function saveState() {
  try {
    if (state?.id) {
      hub.classes[state.id] = state;
      hub.activeClassId = state.id;
    }
    localStorage.setItem(HUB_STORAGE_KEY, JSON.stringify(hub));
  } catch {}
}

function getActiveStudents() {
  return Array.isArray(state?.students) ? state.students : [];
}

function getPresentStudents() {
  return getActiveStudents().filter(s => state.attendance?.[s.id] !== false);
}

function getActiveWorld() {
  return ADVENTURE_WORLDS.find(w => w.id === state?.worldId) || ADVENTURE_WORLDS[0];
}

function getActiveTeams() {
  return Array.isArray(state?.teams) && state.teams.length >= 2 ? state.teams : createDefaultTeams(4);
}

function getStudentTeam(studentId) {
  const teams = getActiveTeams();
  const tid = state?.studentTeams?.[studentId];
  return teams.find(t => t.id === tid) || teams[0];
}

function announce(msg) {
  const el = document.getElementById('liveAnnouncer');
  if (el) el.textContent = msg;
}

// --- Mascot Builders (Synchronous decode for instant sprite painting) ---
function buildAvatarElement(student, extraClass = '') {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const meta = avatarMetaFor(student?.avatar);
  const sprite = SUNDAY_SPRITES[student?.avatar] || (meta?.spriteSheet ? { cls: meta.spriteCls, sheet: meta.spriteSheet } : null);
  if (!prefersReduced && sprite) {
    const wrap = document.createElement('span');
    wrap.className = `animal-sprite animal-sprite-${sprite.cls}${extraClass ? ` ${extraClass}` : ''}`;
    wrap.setAttribute('aria-hidden', 'true');
    const img = document.createElement('img');
    img.src = sprite.sheet;
    img.alt = '';
    wrap.appendChild(img);
    return wrap;
  }
  const wrap = document.createElement('span');
  wrap.className = `animal-portrait-wrap${extraClass ? ` ${extraClass}` : ''}`;
  wrap.setAttribute('aria-hidden', 'true');
  const img = document.createElement('img');
  img.src = student?.avatar || AVATAR_CATALOG[0].avatar;
  img.alt = '';
  wrap.appendChild(img);
  return wrap;
}

function buildClickableAvatarButton(student, imgClass = 'chip-avatar') {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'avatar-edit-btn';
  btn.title = `Change cute mascot for ${student.name}`;
  btn.setAttribute('aria-label', `Change mascot avatar for ${student.name}`);
  const img = document.createElement('img');
  img.src = student.avatar || AVATAR_CATALOG[0].avatar;
  img.alt = '';
  img.className = imgClass;
  btn.appendChild(img);
  btn.addEventListener('click', e => {
    e.stopPropagation();
    openAvatarPicker(student.id);
  });
  return btn;
}

// --- Stage Animation & Tag Cache ---
const hikeTagNodes = new Map();
const hikeTeamTagNodes = new Map();
let raceAnimId = null;
let gatherTimeoutId = null;
let latestBoard = null;
let latestTeamBoard = null;
let latestPositions = new Map();
let latestTeamPositions = new Map();

function invalidateStageNodes() {
  cancelRaceAnimation();
  hikeTagNodes.clear();
  hikeTeamTagNodes.clear();
  document.getElementById('hikeStudentTags')?.replaceChildren();
}

function cancelRaceAnimation() {
  if (gatherTimeoutId) {
    clearTimeout(gatherTimeoutId);
    gatherTimeoutId = null;
  }
  if (raceAnimId) {
    cancelAnimationFrame(raceAnimId);
    raceAnimId = null;
  }
  [hikeTagNodes, hikeTeamTagNodes].forEach(map => {
    map.forEach(tag => {
      tag.classList.remove('is-hiking');
      tag.style.transition = '';
    });
  });
}

function showCheerEmote(tagEl, text = null) {
  if (!tagEl) return;
  tagEl.querySelector('.tag-emote-bubble')?.remove();
  const cheers = getActiveWorld().cheers || ['Onwards! ⭐'];
  const bubble = document.createElement('span');
  bubble.className = 'tag-emote-bubble';
  bubble.textContent = text || cheers[Math.floor(Math.random() * cheers.length)];
  tagEl.appendChild(bubble);
  setTimeout(() => {
    if (bubble.parentNode === tagEl) bubble.remove();
  }, 1650);
}

function triggerParticleBurst(tagEl) {
  if (!tagEl || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const particles = getActiveWorld().particles || ['⭐', '✨', '🚀'];
  for (let i = 0; i < 9; i += 1) {
    const p = document.createElement('span');
    p.className = 'burst-particle';
    p.textContent = particles[i % particles.length];
    const angle = (Math.PI * 2 * i) / 9 + (Math.random() - 0.5) * 0.35;
    const dist = 26 + Math.random() * 24;
    p.style.setProperty('--tx', `${Math.round(Math.cos(angle) * dist)}px`);
    p.style.setProperty('--ty', `${Math.round(Math.sin(angle) * dist - 14)}px`);
    tagEl.appendChild(p);
    setTimeout(() => {
      if (p.parentNode === tagEl) p.remove();
    }, 760);
  }
}

function updateStageCaption() {
  const cap = document.getElementById('stageCaptionBar');
  if (!cap) return;
  const world = getActiveWorld();
  const students = getActiveStudents();
  if (students.length === 0) {
    cap.textContent = 'Click "Create My Class" or "Try Sample Class" above to populate the world.';
    return;
  }
  if (state.mode === 'teams' && latestTeamBoard) {
    const sel = latestTeamBoard.teamRows.find(t => t.team.id === state.selectedTeamId)
      || (latestTeamBoard.hasStarted ? latestTeamBoard.teamRows[0] : null);
    if (sel && latestTeamBoard.hasStarted) {
      cap.textContent = `#${sel.rank} ${sel.team.icon} ${sel.team.name} — ${sel.avgPoints} avg pts/student (${sel.totalPoints} total · ${sel.memberCount} members)`;
      return;
    }
    cap.textContent = `Teams ready in ${world.name} — award points in ✏️ Points to race!`;
    return;
  }
  if (latestBoard?.hasStarted) {
    const row = latestBoard.rows.find(r => r.student.id === state.selectedId) || latestBoard.rows[0];
    if (row) {
      const team = getStudentTeam(row.student.id);
      cap.textContent = `#${row.rank} ${row.student.name}${team ? ` (${team.icon} ${team.name})` : ''} — ${row.points} pts`;
      return;
    }
  }
  cap.textContent = `Tap any explorer in ${world.name} to cheer, or press ${world.actionLabel} to race!`;
}

function createStudentTagNode(student) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'hike-tag';
  btn.dataset.studentId = student.id;

  const rk = document.createElement('span');
  rk.className = 'hike-rk';
  rk.textContent = '—';

  const av = document.createElement('span');
  av.className = 'hike-av';
  av.appendChild(buildAvatarElement(student, 'hike-sprite'));

  const lbl = document.createElement('span');
  lbl.className = 'hike-lbl';
  lbl.textContent = student.name.split(/\s+/)[0] || student.name;

  btn.append(rk, av, lbl);
  btn.addEventListener('click', () => {
    state.selectedId = student.id;
    sfx.xpGain();
    showCheerEmote(btn);
    triggerParticleBurst(btn);
    updateStageCaption();
    saveState();
  });
  return btn;
}

function updateStudentTagNode(tag, row, pos, board, skipCoords = false) {
  tag.classList.toggle('is-leader', board.hasStarted && row.rank === 1);
  tag.classList.toggle('is-top3', board.hasStarted && row.rank <= 3);
  if (!skipCoords) {
    tag.style.left = `${pos.x}%`;
    tag.style.top = `${pos.y}%`;
  }
  tag.querySelector('.hike-rk').textContent = board.hasStarted ? `#${row.rank}` : '—';
  tag.querySelector('.hike-lbl').textContent = row.student.name.split(/\s+/)[0] || row.student.name;
  tag.setAttribute(
    'aria-label',
    board.hasStarted
      ? `#${row.rank} ${row.student.name}, ${row.points} points`
      : `${row.student.name}, 0 points`,
  );
  tag.title = `${row.student.name} · ${row.points} pts`;
}

function createTeamTagNode(teamRow) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'hike-tag';
  btn.dataset.teamId = teamRow.team.id;
  btn.style.setProperty('--team-color', teamRow.team.color || '#2563eb');

  const rk = document.createElement('span');
  rk.className = 'hike-rk';
  rk.textContent = '—';

  const crest = document.createElement('span');
  crest.className = 'team-crest-bubble';
  crest.textContent = teamRow.team.icon || '⚡';

  const fan = document.createElement('span');
  fan.className = 'team-avatars-fan';

  const lbl = document.createElement('span');
  lbl.className = 'hike-lbl';

  btn.append(rk, crest, fan, lbl);
  btn.addEventListener('click', () => {
    state.selectedTeamId = teamRow.team.id;
    sfx.xpGain();
    showCheerEmote(btn, `Go ${teamRow.team.name}! ${teamRow.team.icon}`);
    triggerParticleBurst(btn);
    updateStageCaption();
    saveState();
  });
  return btn;
}

function updateTeamTagNode(tag, teamRow, pos, teamBoard, skipCoords = false) {
  tag.style.setProperty('--team-color', teamRow.team.color || '#2563eb');
  tag.classList.toggle('is-leader', teamBoard.hasStarted && teamRow.rank === 1);
  tag.classList.toggle('is-top3', teamBoard.hasStarted && teamRow.rank <= 3);
  if (!skipCoords) {
    tag.style.left = `${pos.x}%`;
    tag.style.top = `${pos.y}%`;
  }
  tag.querySelector('.hike-rk').textContent = teamBoard.hasStarted ? `#${teamRow.rank}` : '—';
  tag.querySelector('.team-crest-bubble').textContent = teamRow.team.icon || '⚡';

  const fan = tag.querySelector('.team-avatars-fan');
  fan.replaceChildren();
  teamRow.members.slice(0, 4).forEach(m => {
    const img = document.createElement('img');
    img.src = m.student.avatar;
    img.alt = '';
    img.className = 'team-fan-av';
    fan.appendChild(img);
  });

  const val = teamBoard.scoringMode === 'total' ? `${teamRow.totalPoints} pts` : `${teamRow.avgPoints} avg`;
  tag.querySelector('.hike-lbl').textContent = `${teamRow.team.name} · ${val}`;
  tag.title = `${teamRow.team.name} · Avg ${teamRow.avgPoints} pts · Total ${teamRow.totalPoints} pts`;
}

function renderWorldStage(board, teamBoard, skipCoords = false) {
  const layer = document.getElementById('hikeStudentTags');
  if (!layer) return;

  latestBoard = board;
  latestTeamBoard = teamBoard;

  if (state.mode === 'teams') {
    const positions = calculateTeamWorldPositions(teamBoard.teamRows);
    latestTeamPositions = positions;
    const validIds = new Set(teamBoard.teamRows.map(r => r.team.id));
    Array.from(layer.children).forEach(c => {
      if (!c.dataset.teamId || !validIds.has(c.dataset.teamId)) c.remove();
    });
    teamBoard.teamRows.forEach(tr => {
      let tag = hikeTeamTagNodes.get(tr.team.id);
      if (!tag) {
        tag = createTeamTagNode(tr);
        hikeTeamTagNodes.set(tr.team.id, tag);
      }
      const pos = positions.get(tr.team.id) || { x: 50, y: 84, tier: 'base' };
      updateTeamTagNode(tag, tr, pos, teamBoard, skipCoords);
      if (tag.parentNode !== layer) layer.appendChild(tag);
    });
    updateStageCaption();
    return;
  }

  const positions = calculateSundayMountainPositions(board.rows);
  latestPositions = positions;
  const presentIds = new Set(board.rows.map(r => r.student.id));
  Array.from(layer.children).forEach(c => {
    if (!c.dataset.studentId || !presentIds.has(c.dataset.studentId)) c.remove();
  });
  board.rows.forEach(row => {
    let tag = hikeTagNodes.get(row.student.id);
    if (!tag) {
      tag = createStudentTagNode(row.student);
      hikeTagNodes.set(row.student.id, tag);
    }
    const pos = positions.get(row.student.id) || { x: 50, y: 85, tier: 'base' };
    updateStudentTagNode(tag, row, pos, board, skipCoords);
    if (tag.parentNode !== layer) layer.appendChild(tag);
  });
  updateStageCaption();
}

function clampPct(val, min = 8, max = 92) {
  return Math.max(min, Math.min(max, val));
}

function evalCubicBezier(t, p0, p1, p2, p3) {
  const u = 1 - t;
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function triggerRaceAnimation() {
  cancelRaceAnimation();
  const students = getActiveStudents();
  if (students.length === 0) return;

  if (state.view !== 'world') {
    state.view = 'world';
    renderLeaderboard();
    saveState();
  }

  const board = computeSimpleLeaderboard({ students, points: state.points, attendance: state.attendance });
  const teamBoard = computeTeamLeaderboard({
    teams: getActiveTeams(),
    rows: board.rows,
    scoringMode: state.teamScoringMode,
    studentTeams: state.studentTeams,
  });
  renderWorldStage(board, teamBoard);

  const isTeams = state.mode === 'teams';
  const items = isTeams ? teamBoard.teamRows : board.rows;
  const started = isTeams ? teamBoard.hasStarted : board.hasStarted;
  const nodeMap = isTeams ? hikeTeamTagNodes : hikeTagNodes;
  const targetMap = isTeams ? latestTeamPositions : latestPositions;
  const idOf = item => (isTeams ? item.team.id : item.student.id);

  if (!started) {
    sfx.blip();
    items.slice(0, 4).forEach(it => showCheerEmote(nodeMap.get(idOf(it)), 'Ready! ⭐'));
    announce('Award points on the Points tab to launch the race!');
    return;
  }

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) {
    sfx.fanfare();
    const first = items[0];
    if (first) showCheerEmote(nodeMap.get(idOf(first)), '#1 Leader! 👑');
    return;
  }

  const zeroItems = items.map(it => (isTeams ? { ...it, totalPoints: 0 } : { ...it, points: 0, percent: 0 }));
  const baseCoords = isTeams ? calculateTeamWorldPositions(zeroItems) : calculateSundayMountainPositions(zeroItems);

  sfx.blip();
  const startCoords = new Map();
  items.forEach((it, idx) => {
    const id = idOf(it);
    const tag = nodeMap.get(id);
    const bPos = baseCoords.get(id) || { x: 18 + (idx % 5) * 16, y: 84 };
    startCoords.set(id, bPos);
    if (tag) {
      tag.classList.remove('is-leader', 'is-top3');
      tag.style.transition = 'left 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), top 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)';
      tag.style.left = `${bPos.x}%`;
      tag.style.top = `${bPos.y}%`;
      if (idx < 3) showCheerEmote(tag, 'Starting Line! ✨');
    }
  });

  gatherTimeoutId = setTimeout(() => {
    gatherTimeoutId = null;
    const runners = items.map((item, idx) => {
      const id = idOf(item);
      const tag = nodeMap.get(id);
      const start = startCoords.get(id) || { x: 50, y: 85 };
      const dest = targetMap.get(id) || { x: 50, y: 85, tier: 'base' };
      const swing = idx % 2 === 0 ? -18 : 18;
      return {
        item,
        tag,
        start,
        dest,
        cx1: clampPct(start.x + swing),
        cy1: start.y - (start.y - dest.y) * 0.35,
        cx2: clampPct(dest.x - swing * 0.8),
        cy2: start.y - (start.y - dest.y) * 0.72,
        delay: (idx % 5) * 70,
        duration: 2100 + (items.length - idx) * 60,
        arrived: false,
      };
    });
    runners.forEach(r => { if (r.tag) r.tag.style.transition = 'none'; });

    const t0 = performance.now();
    const tick = now => {
      let allDone = true;
      for (const r of runners) {
        if (!r.tag) continue;
        const elapsed = now - t0 - r.delay;
        if (elapsed < 0) { allDone = false; continue; }
        const rawT = Math.min(1, elapsed / r.duration);
        const eased = easeInOutCubic(rawT);
        r.tag.style.left = `${evalCubicBezier(eased, r.start.x, r.cx1, r.cx2, r.dest.x)}%`;
        r.tag.style.top = `${evalCubicBezier(eased, r.start.y, r.cy1, r.cy2, r.dest.y)}%`;
        if (rawT < 1) {
          r.tag.classList.add('is-hiking');
          allDone = false;
        } else if (!r.arrived) {
          r.arrived = true;
          r.tag.classList.remove('is-hiking');
          r.tag.style.transition = '';
          if (isTeams) updateTeamTagNode(r.tag, r.item, r.dest, teamBoard, false);
          else updateStudentTagNode(r.tag, r.item, r.dest, board, false);
          if (r.item.rank === 1) {
            sfx.fanfare();
            triggerParticleBurst(r.tag);
            showCheerEmote(r.tag, '#1 Champion! 👑');
          } else if (r.item.rank <= 3) {
            sfx.xpGain();
            triggerParticleBurst(r.tag);
            showCheerEmote(r.tag, `#${r.item.rank} Podium! 🏆`);
          }
        }
      }
      if (!allDone) raceAnimId = requestAnimationFrame(tick);
      else raceAnimId = null;
    };
    raceAnimId = requestAnimationFrame(tick);
  }, 880);
}

// --- World Picker & Chrome ---
function renderWorldChrome() {
  const world = getActiveWorld();
  const btnPick = document.getElementById('btnWorldPicker');
  if (btnPick) btnPick.textContent = `${world.icon} ${world.name.split(' ')[0]} ▾`;

  const stage = document.getElementById('hikeStageContainer');
  if (stage) {
    stage.style.backgroundImage = `linear-gradient(180deg, rgba(11, 29, 58, 0.06) 0%, rgba(11, 29, 58, 0.14) 100%), url('${world.bg}')`;
  }

  const summitPill = document.getElementById('stageSummitPill');
  if (summitPill) summitPill.textContent = world.summitTitle;

  const raceBtn = document.getElementById('btnRaceNow');
  if (raceBtn) raceBtn.textContent = world.actionLabel;
}

function renderWorldPicker() {
  const grid = document.getElementById('worldPickerGrid');
  if (!grid) return;
  grid.replaceChildren();
  ADVENTURE_WORLDS.forEach(world => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'world-card-btn';
    btn.setAttribute('aria-pressed', String(world.id === state.worldId));

    const thumb = document.createElement('img');
    thumb.src = world.bg;
    thumb.alt = '';
    thumb.className = 'world-card-thumb';

    const label = document.createElement('span');
    label.className = 'world-card-label';
    label.textContent = `${world.icon} ${world.name}`;

    btn.append(thumb, label);
    btn.addEventListener('click', () => {
      state.worldId = world.id;
      renderWorldChrome();
      renderWorldPicker();
      renderLeaderboard();
      sfx.chime();
      announce(`Switched world to ${world.name}.`);
      saveState();
    });
    grid.appendChild(btn);
  });
}

// --- Leaderboard, Podium & Simple Ranks ---
function renderPodium(board, teamBoard) {
  const host = document.getElementById('podiumStage');
  if (!host) return;
  host.replaceChildren();

  const students = getActiveStudents();
  if (students.length === 0) return;

  const isTeams = state.mode === 'teams';
  const started = isTeams ? teamBoard.hasStarted : board.hasStarted;

  if (!started) {
    const note = document.createElement('p');
    note.className = 'podium-quiet-note';
    note.textContent = 'No points yet — switch to ✏️ Points to award points and reveal the Top 3 Podium.';
    host.appendChild(note);
    return;
  }

  const podium = isTeams ? teamBoard.podium : board.podium;
  [1, 0, 2].forEach(idx => {
    const entry = podium[idx];
    if (!entry) return;
    const card = document.createElement('article');
    card.className = `podium-card podium-slot-${idx + 1}`;
    const medal = document.createElement('div');
    medal.className = 'podium-medal';
    medal.textContent = entry.rank === 1 ? '👑 #1' : entry.rank === 2 ? '🥈 #2' : `🥉 #${entry.rank}`;

    if (isTeams) {
      const emblem = document.createElement('div');
      emblem.className = 'team-podium-emblem';
      emblem.style.setProperty('--team-color', entry.team.color || '#2563eb');
      emblem.textContent = entry.team.icon || '⚡';
      const h3 = document.createElement('h3');
      h3.textContent = entry.team.name;
      const pts = document.createElement('div');
      pts.className = 'podium-pts';
      pts.textContent = teamBoard.scoringMode === 'total'
        ? `${entry.totalPoints} pts (Avg ${entry.avgPoints})`
        : `${entry.avgPoints} avg (${entry.totalPoints} total)`;
      card.append(medal, emblem, h3, pts);
    } else {
      const av = buildAvatarElement(entry.student, 'podium-avatar');
      const h3 = document.createElement('h3');
      h3.textContent = entry.student.name;
      const pts = document.createElement('div');
      pts.className = 'podium-pts';
      pts.textContent = `${entry.points} pts`;
      card.append(medal, av, h3, pts);
    }
    host.appendChild(card);
  });
}

function renderRanksLists(board, teamBoard) {
  const sList = document.getElementById('studentRanksList');
  const tList = document.getElementById('teamRanksList');
  if (!sList || !tList) return;

  const isTeams = state.mode === 'teams';
  sList.hidden = isTeams;
  tList.hidden = !isTeams;

  if (!isTeams) {
    sList.replaceChildren();
    board.rows.forEach(row => {
      const li = document.createElement('li');
      li.className = 'simple-rank-row';

      const rk = document.createElement('span');
      rk.className = `rank-num${board.hasStarted && row.rank <= 3 ? ` is-top-${row.rank}` : ''}`;
      rk.textContent = board.hasStarted ? `#${row.rank}` : '—';

      const avBtn = buildClickableAvatarButton(row.student, 'chip-avatar');

      const nameCol = document.createElement('div');
      nameCol.className = 'rank-name-col';
      const strong = document.createElement('strong');
      strong.textContent = row.student.name;
      const team = getStudentTeam(row.student.id);
      const tPill = document.createElement('span');
      tPill.className = 'team-dot-pill';
      tPill.style.setProperty('--team-color', team.color || '#2563eb');
      tPill.textContent = `${team.icon} ${team.name.replace(/^Team\s+/i, '')}`;
      nameCol.append(strong, tPill);

      const track = document.createElement('div');
      track.className = 'milestone-track';
      track.setAttribute('aria-hidden', 'true');
      const fill = document.createElement('div');
      fill.className = 'milestone-fill';
      fill.style.width = `${row.percent}%`;
      track.appendChild(fill);

      const pts = document.createElement('span');
      pts.className = 'rank-pts-pill';
      pts.textContent = `${row.points} pts`;

      li.append(rk, avBtn, nameCol, track, pts);
      sList.appendChild(li);
    });
    return;
  }

  tList.replaceChildren();
  teamBoard.teamRows.forEach(tr => {
    const li = document.createElement('li');
    li.className = 'card-surface team-rank-card';
    li.style.setProperty('--team-color', tr.team.color || '#2563eb');

    const top = document.createElement('div');
    top.className = 'team-rank-top';
    const left = document.createElement('div');
    left.className = 'team-rank-left';
    const rk = document.createElement('span');
    rk.className = `rank-num${teamBoard.hasStarted && tr.rank <= 3 ? ` is-top-${tr.rank}` : ''}`;
    rk.textContent = teamBoard.hasStarted ? `#${tr.rank}` : '—';
    const emblem = document.createElement('span');
    emblem.className = 'team-emblem-md';
    emblem.textContent = tr.team.icon || '⚡';
    const meta = document.createElement('div');
    const h3 = document.createElement('h3');
    h3.textContent = tr.team.name;
    const sub = document.createElement('span');
    sub.className = 'muted-note';
    sub.textContent = `${tr.memberCount} ${tr.memberCount === 1 ? 'member' : 'members'}`;
    meta.append(h3, sub);
    left.append(rk, emblem, meta);

    const sc = document.createElement('div');
    sc.className = 'team-rank-score';
    sc.textContent = teamBoard.scoringMode === 'total'
      ? `${tr.totalPoints} total pts (Avg ${tr.avgPoints})`
      : `${tr.avgPoints} avg pts/student (${tr.totalPoints} total)`;
    top.append(left, sc);

    const track = document.createElement('div');
    track.className = 'milestone-track';
    const fill = document.createElement('div');
    fill.className = 'milestone-fill';
    fill.style.width = `${tr.avgPercent}%`;
    fill.style.background = tr.team.color || 'var(--navy)';
    track.appendChild(fill);

    const members = document.createElement('div');
    members.className = 'team-members-row';
    tr.members.forEach(m => {
      const chip = document.createElement('span');
      chip.className = 'team-member-chip';
      const img = document.createElement('img');
      img.src = m.student.avatar;
      img.alt = '';
      img.className = 'team-mini-av';
      const txt = document.createElement('span');
      txt.textContent = `${m.student.name.split(/\s+/)[0]} · ${m.points}`;
      chip.append(img, txt);
      members.appendChild(chip);
    });

    li.append(top, track, members);
    tList.appendChild(li);
  });
}

function renderLeaderboard() {
  renderWorldChrome();
  const students = getActiveStudents();
  const titleEl = document.getElementById('headerClassTitle');
  if (titleEl) titleEl.textContent = state.className || 'Classroom Arena';

  const banner = document.getElementById('hubWelcomeBanner');
  if (banner) banner.hidden = students.length > 0;

  const isTeams = state.mode === 'teams';
  const isRanks = state.view === 'ranks';
  document.getElementById('btnModeStudents')?.setAttribute('aria-pressed', String(!isTeams));
  document.getElementById('btnModeTeams')?.setAttribute('aria-pressed', String(isTeams));
  document.getElementById('btnViewWorld')?.setAttribute('aria-pressed', String(!isRanks));
  document.getElementById('btnViewRanks')?.setAttribute('aria-pressed', String(isRanks));

  const teamRule = document.getElementById('teamRuleRow');
  if (teamRule) teamRule.hidden = !(isTeams && students.length > 0);
  document.getElementById('btnTeamAvg')?.setAttribute('aria-pressed', String(state.teamScoringMode !== 'total'));
  document.getElementById('btnTeamTotal')?.setAttribute('aria-pressed', String(state.teamScoringMode === 'total'));

  document.getElementById('worldViewWrap').hidden = isRanks;
  document.getElementById('ranksViewWrap').hidden = !isRanks;

  const board = computeSimpleLeaderboard({ students, points: state.points, attendance: state.attendance });
  const teamBoard = computeTeamLeaderboard({
    teams: getActiveTeams(),
    rows: board.rows,
    scoringMode: state.teamScoringMode,
    studentTeams: state.studentTeams,
  });

  renderWorldStage(board, teamBoard, Boolean(raceAnimId));
  renderRanksLists(board, teamBoard);
  renderPodium(board, teamBoard);
}

// --- Points Tab ---
function renderPointsGrid() {
  const students = getActiveStudents();
  const present = getPresentStudents();
  const totalPts = present.reduce((sum, s) => sum + (Number(state.points?.[s.id]) || 0), 0);

  const meta = document.getElementById('pointsCountMeta');
  if (meta) {
    meta.textContent = students.length === 0
      ? 'No students yet'
      : `${present.length}/${students.length} present · ${totalPts} total pts`;
  }

  const grid = document.getElementById('pointsGrid');
  if (!grid) return;
  grid.replaceChildren();

  if (students.length === 0) {
    const empty = document.createElement('p');
    empty.className = 'muted-note';
    empty.textContent = 'No students in this class yet — open 📚 Classes to add students or create a class.';
    grid.appendChild(empty);
    return;
  }

  students.forEach(student => {
    const isPresent = state.attendance[student.id] !== false;
    const pts = Math.max(0, Math.round(Number(state.points[student.id]) || 0));
    const team = getStudentTeam(student.id);

    const card = document.createElement('article');
    card.className = `point-card${isPresent ? '' : ' is-absent'}`;

    const left = document.createElement('div');
    left.className = 'point-student-left';
    const avBtn = buildClickableAvatarButton(student, 'chip-avatar');

    const nameWrap = document.createElement('div');
    nameWrap.className = 'point-name-wrap';
    const nameEl = document.createElement('span');
    nameEl.className = 'point-student-name';
    nameEl.textContent = student.name;

    const sub = document.createElement('div');
    sub.className = 'point-sub-meta';
    const dot = document.createElement('span');
    dot.className = 'team-dot';
    dot.style.setProperty('--team-color', team.color || '#2563eb');
    const teamTxt = document.createElement('span');
    teamTxt.textContent = team.name.replace(/^Team\s+/i, '');
    const chk = document.createElement('input');
    chk.type = 'checkbox';
    chk.className = 'present-chk';
    chk.checked = isPresent;
    chk.setAttribute('aria-label', `${student.name} present`);
    chk.addEventListener('change', () => {
      state.attendance[student.id] = chk.checked;
      saveState();
      renderPointsGrid();
      renderLeaderboard();
    });
    sub.append(chk, dot, teamTxt);
    nameWrap.append(nameEl, sub);
    left.append(avBtn, nameWrap);

    const right = document.createElement('div');
    right.className = 'point-controls-right';
    const pill = document.createElement('span');
    pill.className = `point-total-pill${pts > 0 ? ' has-pts' : ''}`;
    pill.textContent = `${pts} pts`;
    right.appendChild(pill);

    [-1, 1, 2, 5].forEach(delta => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = `pt-btn${delta < 0 ? ' pt-minus' : delta === 5 ? ' pt-plus-five' : ''}`;
      b.textContent = delta > 0 ? `+${delta}` : '−1';
      b.setAttribute('aria-label', `${delta > 0 ? `Add ${delta}` : 'Subtract 1'} point for ${student.name}`);
      b.addEventListener('click', () => {
        const next = Math.max(0, (Number(state.points[student.id]) || 0) + delta);
        state.points[student.id] = next;
        pill.textContent = `${next} pts`;
        pill.className = `point-total-pill${next > 0 ? ' has-pts' : ''}`;
        if (delta >= 5) sfx.chime();
        else sfx.blip();
        saveState();
        renderPointsMetaOnly();
        renderLeaderboard();
      });
      right.appendChild(b);
    });

    card.append(left, right);
    grid.appendChild(card);
  });
}

function renderPointsMetaOnly() {
  const students = getActiveStudents();
  const present = getPresentStudents();
  const totalPts = present.reduce((sum, s) => sum + (Number(state.points?.[s.id]) || 0), 0);
  const meta = document.getElementById('pointsCountMeta');
  if (meta && students.length > 0) {
    meta.textContent = `${present.length}/${students.length} present · ${totalPts} total pts`;
  }
}

// --- Full Sync ---
function syncAll() {
  invalidateStageNodes();
  renderWorldChrome();
  renderWorldPicker();
  renderLeaderboard();
  renderPointsGrid();
  const mgrBtn = document.getElementById('btnOpenClassManager');
  if (mgrBtn) {
    const count = Object.keys(hub.classes).length;
    mgrBtn.textContent = count > 1 ? `📚 Classes (${count})` : '📚 Classes';
  }
}

// --- Avatar Picker Modal ---
let avatarTargetId = null;
let avatarFilter = 'all';

function renderAvatarPickerGrid() {
  const grid = document.getElementById('avatarPickerGrid');
  if (!grid) return;
  const search = (document.getElementById('inputAvatarSearch')?.value || '').trim().toLowerCase();
  const student = getActiveStudents().find(s => s.id === avatarTargetId);

  document.getElementById('btnAvatarFilterAll')?.setAttribute('aria-pressed', String(avatarFilter === 'all'));
  document.getElementById('btnAvatarFilterAnimated')?.setAttribute('aria-pressed', String(avatarFilter === 'animated'));
  document.getElementById('btnAvatarFilterNew')?.setAttribute('aria-pressed', String(avatarFilter === 'new'));

  const filtered = AVATAR_CATALOG.filter(entry => {
    if (avatarFilter === 'animated' && !entry.spriteSheet) return false;
    if (avatarFilter === 'new' && !entry.isNew) return false;
    if (search && !entry.label.toLowerCase().includes(search) && !entry.id.toLowerCase().includes(search)) return false;
    return true;
  });

  grid.replaceChildren();
  filtered.forEach(entry => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `avatar-option-btn${student?.avatar === entry.avatar ? ' is-selected' : ''}`;
    btn.setAttribute('aria-pressed', String(Boolean(student?.avatar === entry.avatar)));

    const img = document.createElement('img');
    img.src = entry.avatar;
    img.alt = entry.label;
    img.className = 'avatar-option-img';

    const lbl = document.createElement('span');
    lbl.className = 'avatar-option-label';
    lbl.textContent = entry.label;

    const tag = document.createElement('span');
    tag.className = `avatar-option-tag ${entry.spriteSheet ? 'tag-anim' : 'tag-new'}`;
    tag.textContent = entry.spriteSheet ? (entry.isNew ? '✨ Animated' : 'Animated') : '✨ New';

    btn.append(img, lbl, tag);
    btn.addEventListener('click', () => {
      if (!student) return;
      Object.assign(student, makeAvatarFields(entry.avatar));
      saveState();
      syncAll();
      if (document.getElementById('classManagerDialog')?.open) renderRosterPane();
      sfx.xpGain();
      announce(`Updated ${student.name}'s mascot to ${entry.label}.`);
      document.getElementById('avatarPickerDialog')?.close();
    });
    grid.appendChild(btn);
  });
}

function openAvatarPicker(studentId) {
  const student = getActiveStudents().find(s => s.id === studentId);
  if (!student) return;
  avatarTargetId = studentId;
  const sub = document.getElementById('avatarPickerSubtitle');
  if (sub) sub.textContent = `Pick a cute mascot for ${student.name} (${AVATAR_CATALOG.length} animals)`;
  const inp = document.getElementById('inputAvatarSearch');
  if (inp) inp.value = '';
  avatarFilter = 'all';
  renderAvatarPickerGrid();
  document.getElementById('avatarPickerDialog')?.showModal();
}

// --- Class, Roster & Team Manager Modal ---
let activeMgrTab = 'classes';

function renderClassesPane() {
  const list = document.getElementById('mgrClassesList');
  if (!list) return;
  list.replaceChildren();
  const entries = Object.values(hub.classes);

  entries.forEach(cls => {
    const isActive = cls.id === state.id;
    const card = document.createElement('article');
    card.className = `mgr-class-card${isActive ? ' is-active-class' : ''}`;

    const info = document.createElement('div');
    info.className = 'mgr-class-info';
    const h4 = document.createElement('h4');
    h4.textContent = cls.className;
    const world = ADVENTURE_WORLDS.find(w => w.id === cls.worldId) || ADVENTURE_WORLDS[0];
    const p = document.createElement('p');
    p.className = 'muted-note';
    p.textContent = `${cls.students.length} students · ${cls.teams.length} teams · ${world.icon} ${world.name}`;
    info.append(h4, p);

    const actions = document.createElement('div');
    actions.className = 'mgr-class-actions';

    const openBtn = document.createElement('button');
    openBtn.type = 'button';
    openBtn.className = isActive ? 'btn-gold btn-sm' : 'btn-primary btn-sm';
    openBtn.textContent = isActive ? '✓ Active' : 'Open';
    openBtn.disabled = isActive;
    openBtn.addEventListener('click', () => {
      hub.activeClassId = cls.id;
      state = cls;
      syncAll();
      renderClassManager();
      saveState();
      sfx.chime();
    });

    const shareBtn = document.createElement('button');
    shareBtn.type = 'button';
    shareBtn.className = 'btn-soft btn-sm';
    shareBtn.textContent = '🔗 Share Link';
    shareBtn.addEventListener('click', async () => {
      try {
        const encoded = encodeClassSharePayload({
          name: cls.className,
          worldId: cls.worldId,
          teamScoringMode: cls.teamScoringMode,
          students: cls.students,
          teams: cls.teams,
          studentTeams: cls.studentTeams,
        });
        await navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}#import=${encoded}`);
        shareBtn.textContent = '✓ Copied!';
        setTimeout(() => { shareBtn.textContent = '🔗 Share Link'; }, 1800);
      } catch {
        announce('Unable to copy link automatically.');
      }
    });

    actions.append(openBtn, shareBtn);
    if (entries.length > 1) {
      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn-danger btn-sm';
      delBtn.textContent = 'Remove';
      delBtn.addEventListener('click', () => {
        delete hub.classes[cls.id];
        if (hub.activeClassId === cls.id) {
          const nextId = Object.keys(hub.classes)[0];
          hub.activeClassId = nextId;
          state = hub.classes[nextId];
        }
        syncAll();
        renderClassManager();
        saveState();
        sfx.blip();
      });
      actions.appendChild(delBtn);
    }

    card.append(info, actions);
    list.appendChild(card);
  });
}

function renderRosterPane() {
  const nameInp = document.getElementById('inputEditClassName');
  if (nameInp) nameInp.value = state.className || '';

  const host = document.getElementById('mgrRosterList');
  if (!host) return;
  host.replaceChildren();
  const students = getActiveStudents();
  const teams = getActiveTeams();

  if (students.length === 0) {
    const p = document.createElement('p');
    p.className = 'muted-note';
    p.textContent = 'No students yet — type a student name above or create a class under Classes.';
    host.appendChild(p);
    return;
  }

  students.forEach(student => {
    const row = document.createElement('div');
    row.className = 'mgr-roster-row';

    const avBtn = buildClickableAvatarButton(student, 'chip-avatar');
    const nm = document.createElement('span');
    nm.className = 'mgr-roster-name';
    nm.textContent = student.name;

    const sel = document.createElement('select');
    sel.className = 'mgr-team-select';
    sel.setAttribute('aria-label', `Team for ${student.name}`);
    teams.forEach(t => sel.add(new Option(`${t.icon} ${t.name}`, t.id)));
    sel.value = state.studentTeams[student.id] || teams[0].id;
    sel.addEventListener('change', () => {
      state.studentTeams[student.id] = sel.value;
      syncAll();
      saveState();
      sfx.blip();
    });

    const rem = document.createElement('button');
    rem.type = 'button';
    rem.className = 'btn-soft btn-sm';
    rem.textContent = '✕ Remove';
    rem.addEventListener('click', () => {
      state.students = state.students.filter(s => s.id !== student.id);
      delete state.points[student.id];
      delete state.attendance[student.id];
      delete state.studentTeams[student.id];
      syncAll();
      renderRosterPane();
      saveState();
      sfx.blip();
    });

    row.append(avBtn, nm, sel, rem);
    host.appendChild(row);
  });
}

function renderTeamsPane() {
  const teams = getActiveTeams();
  const countSel = document.getElementById('selectTeamCount');
  const scoreSel = document.getElementById('selectTeamScoring');
  if (countSel) countSel.value = String(teams.length);
  if (scoreSel) scoreSel.value = state.teamScoringMode === 'total' ? 'total' : 'average';

  const host = document.getElementById('mgrTeamsList');
  if (!host) return;
  host.replaceChildren();
  const students = getActiveStudents();

  teams.forEach(team => {
    const members = students.filter(s => (state.studentTeams[s.id] || teams[0].id) === team.id);
    const card = document.createElement('article');
    card.className = 'mgr-team-card';
    card.style.setProperty('--team-color', team.color || '#2563eb');

    const head = document.createElement('div');
    head.className = 'mgr-team-head';
    const iconInp = document.createElement('input');
    iconInp.type = 'text';
    iconInp.className = 'team-icon-input';
    iconInp.maxLength = 4;
    iconInp.value = team.icon;
    iconInp.setAttribute('aria-label', `Icon for ${team.name}`);
    iconInp.addEventListener('input', () => {
      team.icon = iconInp.value || '⚡';
      syncAll();
      saveState();
    });

    const nameInp = document.createElement('input');
    nameInp.type = 'text';
    nameInp.className = 'text-input';
    nameInp.maxLength = 30;
    nameInp.value = team.name;
    nameInp.setAttribute('aria-label', `Team name`);
    nameInp.addEventListener('input', () => {
      team.name = nameInp.value.trim() || 'Team';
      syncAll();
      saveState();
    });
    head.append(iconInp, nameInp);

    const swatches = document.createElement('div');
    swatches.className = 'color-swatch-row';
    TEAM_PALETTE.forEach(p => {
      const sw = document.createElement('button');
      sw.type = 'button';
      sw.className = 'color-swatch-btn';
      sw.style.background = p.color;
      sw.setAttribute('aria-label', `Pick color ${p.color}`);
      sw.setAttribute('aria-pressed', String(team.color === p.color));
      sw.addEventListener('click', () => {
        team.color = p.color;
        renderTeamsPane();
        syncAll();
        saveState();
        sfx.blip();
      });
      swatches.appendChild(sw);
    });

    const mem = document.createElement('p');
    mem.className = 'muted-note';
    mem.textContent = members.length ? members.map(m => m.name).join(', ') : 'No members yet';

    card.append(head, swatches, mem);
    host.appendChild(card);
  });
}

function renderClassManager() {
  document.getElementById('btnMgrTabClasses')?.setAttribute('aria-pressed', String(activeMgrTab === 'classes'));
  document.getElementById('btnMgrTabRoster')?.setAttribute('aria-pressed', String(activeMgrTab === 'roster'));
  document.getElementById('btnMgrTabTeams')?.setAttribute('aria-pressed', String(activeMgrTab === 'teams'));

  document.getElementById('mgrPaneClasses').hidden = activeMgrTab !== 'classes';
  document.getElementById('mgrPaneRoster').hidden = activeMgrTab !== 'roster';
  document.getElementById('mgrPaneTeams').hidden = activeMgrTab !== 'teams';

  if (activeMgrTab === 'classes') renderClassesPane();
  else if (activeMgrTab === 'roster') renderRosterPane();
  else renderTeamsPane();
}

function openClassManager(tabName = 'classes') {
  activeMgrTab = ['classes', 'roster', 'teams'].includes(tabName) ? tabName : 'classes';
  renderClassManager();
  document.getElementById('classManagerDialog')?.showModal();
}

// --- Initialization ---
function initTabs() {
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  function activate(tab, focus = false) {
    state.activeTab = tab.dataset.panel;
    tabs.forEach(t => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.dataset.panel);
      if (panel) panel.hidden = !on;
    });
    if (focus) tab.focus();
    sfx.blip();
    saveState();
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', e => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabs.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        activate(tabs[nextIdx], true);
      }
    });
  });

  const startTab = tabs.find(t => t.dataset.panel === state.activeTab) || tabs[0];
  activate(startTab, false);
}

function initWorldPopover() {
  const trigger = document.getElementById('btnWorldPicker');
  const pop = document.getElementById('worldPickerPopover');
  if (!trigger || !pop) return;
  const supportsAnchor = typeof CSS !== 'undefined' && CSS.supports && CSS.supports('position-area', 'block-end');

  pop.addEventListener('toggle', e => {
    const isOpen = e.newState === 'open';
    trigger.setAttribute('aria-expanded', String(isOpen));
    if (!isOpen) {
      pop.style.position = '';
      pop.style.inset = '';
      pop.style.margin = '';
      pop.style.top = '';
      pop.style.left = '';
      return;
    }
    requestAnimationFrame(() => {
      const t = trigger.getBoundingClientRect();
      const m = pop.getBoundingClientRect();
      const out = m.left < 8 || m.right > window.innerWidth - 8 || m.top < 8 || m.bottom > window.innerHeight - 8;
      if (!supportsAnchor || out) {
        const below = t.bottom + 8 + m.height <= window.innerHeight - 8;
        const topVal = Math.max(8, Math.min(below ? t.bottom + 8 : t.top - m.height - 8, window.innerHeight - m.height - 8));
        const leftVal = Math.max(8, Math.min(t.right - m.width, window.innerWidth - m.width - 8));
        pop.style.position = 'fixed';
        pop.style.inset = 'auto';
        pop.style.margin = '0';
        pop.style.top = `${topVal}px`;
        pop.style.left = `${leftVal}px`;
      }
    });
  });

  pop.addEventListener('click', e => {
    if (e.target.closest('.world-card-btn') && typeof pop.hidePopover === 'function') {
      pop.hidePopover();
    }
  });
}

function initControlsAndModals() {
  const soundBtn = document.getElementById('btnSoundToggle');
  const syncSoundUI = () => {
    if (!soundBtn) return;
    soundBtn.setAttribute('aria-pressed', String(state.soundEnabled));
    soundBtn.textContent = state.soundEnabled ? '🔊' : '🔇';
  };
  soundBtn?.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    syncSoundUI();
    if (state.soundEnabled) sfx.blip();
    saveState();
  });
  syncSoundUI();

  document.getElementById('btnOpenClassManager')?.addEventListener('click', () => openClassManager('classes'));

  document.getElementById('btnModeStudents')?.addEventListener('click', () => {
    cancelRaceAnimation();
    state.mode = 'students';
    sfx.blip();
    renderLeaderboard();
    saveState();
  });
  document.getElementById('btnModeTeams')?.addEventListener('click', () => {
    cancelRaceAnimation();
    state.mode = 'teams';
    sfx.blip();
    renderLeaderboard();
    saveState();
  });
  document.getElementById('btnViewWorld')?.addEventListener('click', () => {
    cancelRaceAnimation();
    state.view = 'world';
    sfx.blip();
    renderLeaderboard();
    saveState();
  });
  document.getElementById('btnViewRanks')?.addEventListener('click', () => {
    cancelRaceAnimation();
    state.view = 'ranks';
    sfx.blip();
    renderLeaderboard();
    saveState();
  });
  document.getElementById('btnRaceNow')?.addEventListener('click', triggerRaceAnimation);
  document.getElementById('btnTeamAvg')?.addEventListener('click', () => {
    state.teamScoringMode = 'average';
    sfx.blip();
    renderLeaderboard();
    saveState();
  });
  document.getElementById('btnTeamTotal')?.addEventListener('click', () => {
    state.teamScoringMode = 'total';
    sfx.blip();
    renderLeaderboard();
    saveState();
  });
  document.getElementById('btnEditTeamsQuick')?.addEventListener('click', () => openClassManager('teams'));

  document.getElementById('btnHubCreateClass')?.addEventListener('click', () => {
    openClassManager('classes');
    setTimeout(() => document.getElementById('inputNewClassName')?.focus(), 60);
  });
  document.getElementById('btnHubLoadDemo')?.addEventListener('click', () => {
    const demo = createDemoHubClass();
    hub.classes[demo.id] = demo;
    pruneEmptyHubWelcome();
    hub.activeClassId = demo.id;
    state = demo;
    syncAll();
    sfx.fanfare();
    saveState();
  });

  // Reset modal
  const resetDlg = document.getElementById('resetScoresDialog');
  document.getElementById('btnOpenResetDialog')?.addEventListener('click', () => resetDlg?.showModal());
  document.getElementById('btnCancelResetScores')?.addEventListener('click', () => resetDlg?.close());
  document.getElementById('btnConfirmResetScores')?.addEventListener('click', () => {
    getActiveStudents().forEach(s => { state.points[s.id] = 0; });
    cancelRaceAnimation();
    resetDlg?.close();
    sfx.blip();
    syncAll();
    saveState();
  });

  // Avatar picker controls
  document.getElementById('inputAvatarSearch')?.addEventListener('input', renderAvatarPickerGrid);
  document.getElementById('btnAvatarFilterAll')?.addEventListener('click', () => { avatarFilter = 'all'; renderAvatarPickerGrid(); });
  document.getElementById('btnAvatarFilterAnimated')?.addEventListener('click', () => { avatarFilter = 'animated'; renderAvatarPickerGrid(); });
  document.getElementById('btnAvatarFilterNew')?.addEventListener('click', () => { avatarFilter = 'new'; renderAvatarPickerGrid(); });

  // Class Manager controls
  const worldSel = document.getElementById('selectNewClassWorld');
  if (worldSel) {
    worldSel.replaceChildren();
    ADVENTURE_WORLDS.forEach(w => worldSel.add(new Option(`${w.icon} ${w.name}`, w.id)));
  }

  document.getElementById('btnMgrTabClasses')?.addEventListener('click', () => { activeMgrTab = 'classes'; renderClassManager(); });
  document.getElementById('btnMgrTabRoster')?.addEventListener('click', () => { activeMgrTab = 'roster'; renderClassManager(); });
  document.getElementById('btnMgrTabTeams')?.addEventListener('click', () => { activeMgrTab = 'teams'; renderClassManager(); });

  const rosterTa = document.getElementById('textareaNewClassRoster');
  const preview = document.getElementById('newClassParsePreview');
  rosterTa?.addEventListener('input', () => {
    const n = parseStudentNames(rosterTa.value).length;
    if (preview) preview.textContent = `${n} ${n === 1 ? 'student' : 'students'} detected · Auto-assigns cute mascots & balanced teams`;
  });

  document.getElementById('formCreateClass')?.addEventListener('submit', e => {
    e.preventDefault();
    const nameVal = (document.getElementById('inputNewClassName')?.value || '').trim();
    const worldId = document.getElementById('selectNewClassWorld')?.value || 'mountain';
    const names = parseStudentNames(rosterTa?.value || '');
    if (names.length === 0) {
      if (preview) preview.textContent = 'Please paste at least 1 student name above.';
      rosterTa?.focus();
      return;
    }
    const students = names.map((nm, idx) => ({
      id: `st_${Date.now().toString(36)}_${idx}`,
      name: nm,
      ...makeAvatarFields(idx),
    }));
    const teams = createDefaultTeams(Math.max(2, Math.min(4, Math.ceil(students.length / 3))));
    const cls = createClassRecord({
      id: `cls_${Date.now().toString(36)}`,
      className: nameVal || 'New Class',
      worldId,
      students,
      teams,
      studentTeams: assignBalancedTeams(students, teams),
    });
    hub.classes[cls.id] = cls;
    pruneEmptyHubWelcome();
    hub.activeClassId = cls.id;
    state = cls;
    document.getElementById('formCreateClass')?.reset();
    if (preview) preview.textContent = '0 students detected · Auto-assigns cute mascots & balanced teams';
    document.getElementById('classManagerDialog')?.close();
    syncAll();
    saveState();
    sfx.fanfare();
  });

  document.getElementById('inputEditClassName')?.addEventListener('input', e => {
    state.className = e.target.value.trim() || 'Class';
    renderLeaderboard();
    saveState();
  });

  document.getElementById('formAddSingleStudent')?.addEventListener('submit', e => {
    e.preventDefault();
    const inp = document.getElementById('inputAddStudentName');
    const nm = parseStudentNames(inp?.value || '')[0];
    if (!nm) return;
    const teams = getActiveTeams();
    const sid = `st_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`;
    state.students.push({ id: sid, name: nm, ...makeAvatarFields(state.students.length) });
    state.points[sid] = 0;
    state.attendance[sid] = true;
    state.studentTeams[sid] = teams[(state.students.length - 1) % teams.length].id;
    if (inp) inp.value = '';
    syncAll();
    renderRosterPane();
    saveState();
    sfx.xpGain();
  });

  document.getElementById('selectTeamCount')?.addEventListener('change', e => {
    const count = Math.max(2, Math.min(6, Number(e.target.value) || 4));
    const cur = getActiveTeams();
    const next = [];
    for (let i = 0; i < count; i += 1) next.push(cur[i] ? { ...cur[i] } : { ...TEAM_PALETTE[i] });
    state.teams = next;
    const valid = new Set(next.map(t => t.id));
    getActiveStudents().forEach((s, idx) => {
      if (!valid.has(state.studentTeams[s.id])) state.studentTeams[s.id] = next[idx % next.length].id;
    });
    syncAll();
    renderTeamsPane();
    saveState();
    sfx.blip();
  });

  document.getElementById('selectTeamScoring')?.addEventListener('change', e => {
    state.teamScoringMode = e.target.value === 'total' ? 'total' : 'average';
    renderLeaderboard();
    saveState();
    sfx.blip();
  });

  document.getElementById('btnMgrAutoBalanceTeams')?.addEventListener('click', () => {
    state.studentTeams = assignBalancedTeams(getActiveStudents(), getActiveTeams());
    syncAll();
    renderTeamsPane();
    saveState();
    sfx.chime();
  });

  // Safari <dialog> light-dismiss fallback
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const dlgs = ['resetScoresDialog', 'avatarPickerDialog', 'classManagerDialog', 'importClassDialog']
      .map(id => document.getElementById(id))
      .filter(Boolean);
    const outside = (e, d) => {
      const r = d.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    dlgs.forEach(d => {
      let downOut = false;
      d.addEventListener('pointerdown', e => { downOut = outside(e, d); });
      d.addEventListener('pointerup', e => { if (downOut && outside(e, d)) d.close(); });
    });
  }
}

function checkIncomingShareHash() {
  if (!window.location.hash || !window.location.hash.startsWith('#import=')) return;
  try {
    const d = decodeClassSharePayload(window.location.hash);
    const prev = document.getElementById('importClassPreviewText');
    const world = ADVENTURE_WORLDS.find(w => w.id === d.worldId) || ADVENTURE_WORLDS[0];
    if (prev) prev.textContent = `Load "${d.name}" (${d.students.length} students · ${world.icon} ${world.name})?`;
    const dlg = document.getElementById('importClassDialog');
    const clearHash = () => history.replaceState(null, '', window.location.pathname + window.location.search);

    document.getElementById('btnCancelImportClass')?.addEventListener('click', () => {
      clearHash();
      dlg?.close();
    }, { once: true });
    document.getElementById('btnConfirmImportClass')?.addEventListener('click', () => {
      const cls = createClassRecord({
        id: `shared_${Date.now().toString(36)}`,
        className: d.name || 'Shared Class',
        worldId: d.worldId || 'mountain',
        teamScoringMode: d.teamScoringMode || 'average',
        students: d.students || [],
        teams: d.teams || null,
        studentTeams: d.studentTeams || null,
      });
      hub.classes[cls.id] = cls;
      pruneEmptyHubWelcome();
      hub.activeClassId = cls.id;
      state = cls;
      syncAll();
      saveState();
      sfx.fanfare();
      clearHash();
      dlg?.close();
    }, { once: true });
    dlg?.showModal();
  } catch {}
}

document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initWorldPopover();
  initControlsAndModals();
  syncAll();
  checkIncomingShareHash();
});
