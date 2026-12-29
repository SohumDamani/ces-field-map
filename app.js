const seedBooths = [
  { id:'mapbox', company:'Mapbox', booth:'W204', hall:'LVCC West', tags:['Mobility','AI','Hiring'], why:'Maps, location AI, navigation SDKs' },
  { id:'here', company:'HERE Technologies', booth:'3526', hall:'LVCC West', tags:['Mobility','AI'], why:'Location platform and automotive maps' },
  { id:'tomtom', company:'TomTom', booth:'W311', hall:'LVCC West', tags:['Mobility','AI'], why:'Maps, traffic, navigation' },
  { id:'waymo', company:'Waymo', booth:'3741', hall:'LVCC West', tags:['Mobility','Robotics','AI'], why:'Autonomous driving showcase' },
  { id:'nvidia', company:'NVIDIA', booth:'Showcase', hall:'Fontainebleau / LVCC', tags:['AI','Robotics','Hiring'], why:'AI compute, robotics, automotive' },
  { id:'qualcomm', company:'Qualcomm', booth:'4901', hall:'LVCC West', tags:['AI','Mobility','Hiring'], why:'Edge AI and automotive platforms' },
  { id:'dexmate', company:'Dexmate', booth:'10108', hall:'LVCC North', tags:['Robotics','AI','Hidden Gem'], why:'Humanoid / embodied AI demo potential' },
  { id:'bosch', company:'Bosch', booth:'22307', hall:'LVCC Central', tags:['Mobility','AI','Hiring'], why:'Automotive tech and sensors' },
  { id:'sonatus', company:'Sonatus', booth:'5925', hall:'LVCC West', tags:['Mobility','AI','Hidden Gem'], why:'Software-defined vehicle platform' }
];

const state = JSON.parse(localStorage.getItem('ces-field-map') || '{"votes":{},"updates":[]}');
const $ = id => document.getElementById(id);
const save = () => localStorage.setItem('ces-field-map', JSON.stringify(state));
const voteScore = id => (state.votes[id]?.worth || 0) - (state.votes[id]?.skip || 0);
const queuePenalty = q => ({'No queue':3,'Short queue':1,'Long queue':-2,'Very long queue':-4}[q] || 0);

function latestUpdate(id){ return state.updates.find(u => u.boothId === id); }
function score(booth, interest){
  const u = latestUpdate(booth.id);
  return voteScore(booth.id) * 3
    + (booth.tags.includes(interest) ? 8 : 0)
    + (booth.tags.includes('Hiring') ? 2 : 0)
    + (booth.tags.includes('Hidden Gem') ? 1 : 0)
    + (u ? queuePenalty(u.queue) + 2 : 0);
}

function renderBooths(){
  const q = $('search').value.toLowerCase();
  const f = $('filter').value;
  $('booths').innerHTML = seedBooths
    .filter(b => (!f || b.tags.includes(f)) && JSON.stringify(b).toLowerCase().includes(q))
    .map(b => `<article class="booth">
      <p class="muted">${b.hall} · Booth ${b.booth}</p>
      <h3>${b.company}</h3><p>${b.why}</p>
      <p>${b.tags.map(t=>`<span class="pill">${t}</span>`).join('')}</p>
      <p class="muted">Worth it ${state.votes[b.id]?.worth||0} · Skip ${state.votes[b.id]?.skip||0}</p>
      <div class="votes">
        <button onclick="vote('${b.id}','worth')">Worth it</button>
        <button class="secondary" onclick="vote('${b.id}','skip')">Skip</button>
      </div></article>`).join('') || '<p>No booths match.</p>';
}

function renderUpdates(){
  $('updates').innerHTML = state.updates.map(u => {
    const b = seedBooths.find(x => x.id === u.boothId);
    return `<div class="update"><strong>${b?.company || u.boothId}</strong>
      <span class="pill">${u.tag}</span><span class="pill">${u.queue}</span>
      <p>${u.note}</p><p class="muted">${new Date(u.createdAt).toLocaleString()}</p></div>`;
  }).join('') || '<p class="muted">No field updates yet.</p>';
}

window.vote = (id, kind) => {
  state.votes[id] ||= {worth:0, skip:0};
  state.votes[id][kind]++;
  save(); renderBooths();
};

function buildRoute(){
  const interest = $('interest').value;
  const mins = Number($('minutes').value);
  const stops = mins === 30 ? 3 : mins === 60 ? 4 : 5;
  const ranked = [...seedBooths].sort((a,b)=>score(b,interest)-score(a,interest)).slice(0, stops);
  const hasVotes = Object.keys(state.votes).length > 0;
  $('routeList').innerHTML = (hasVotes ? '' : '<li class="muted">No live votes yet — seed recommendations.</li>') +
    ranked.map((b,i)=>`<li><strong>${i+1}. ${b.company}</strong> — ${b.hall}, Booth ${b.booth}<br>
      <span class="muted">${b.why} · ~${Math.round(mins/stops)} min · score ${score(b,interest)}</span></li>`).join('');
}

$('updateBooth').innerHTML = seedBooths.map(b=>`<option value="${b.id}">${b.company} (${b.booth})</option>`).join('');
$('search').addEventListener('input', renderBooths);
$('filter').addEventListener('change', renderBooths);
$('buildRoute').addEventListener('click', buildRoute);
$('updateForm').addEventListener('submit', e => {
  e.preventDefault();
  state.updates.unshift({
    boothId:$('updateBooth').value, queue:$('queue').value,
    tag:$('tag').value, note:$('note').value.trim(), createdAt:Date.now()
  });
  save(); e.target.reset(); renderUpdates(); buildRoute();
});

renderBooths(); renderUpdates(); buildRoute();
