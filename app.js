import { data } from './data.js?v=2.0.50';
import { items, sprite, leakPath, getLeak, matches, percentages, uploadEstimate, wikiKey, wikiAliases, wikiIndex, relationRecord, groupRelations, profileEpisodes, approvedMedia, relationshipLabel, orderedRelationshipRecords, accountHead, lifeStatusHidden, creatorAvatar, menuPlacement, loreSegments, wikiSubcategory, accountBody, isProtagonist } from './model.js?v=2.0.50';
const icons = {
  "search": "<circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m15.2 15.2 4.3 4.3\"/>",
  "arrow": "<path d=\"M4.5 12h14.5m-5.5-5.5L19 12l-5.5 5.5\"/>",
  "up": "<path d=\"M6.5 17.5 17.5 6.5M8 6.5h9.5V16\"/>",
  "down": "<path d=\"m6.5 9.5 5.5 5.5 5.5-5.5\"/>",
  "back": "<path d=\"M19.5 12H5m5.5-5.5L5 12l5.5 5.5\"/>",
  "lock": "<rect x=\"5.5\" y=\"10.5\" width=\"13\" height=\"10\" rx=\"2.5\"/><path d=\"M8 10.5V7a4 4 0 0 1 8 0v3.5\"/>",
  "bookmark": "<path d=\"M7 3.8h10a1.8 1.8 0 0 1 1.8 1.8v14a.8.8 0 0 1-1.3.6L12 16.1l-5.5 4.1a.8.8 0 0 1-1.3-.6v-14A1.8 1.8 0 0 1 7 3.8Z\"/>",
  "share": "<path d=\"M12 14V3.5m-4 4 4-4 4 4M6 10.5H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2h-1\"/>",
  "bell": "<path d=\"M5 17.5h14c-1.2-1.5-2-3.4-2-6.5V9a5 5 0 0 0-10 0v2c0 3.1-.8 5-2 6.5ZM10 21h4\"/>",
  "clock": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7.5v5l3 1.8\"/>",
  "alert": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"M12 7.5v5M12 16.5h.01\"/>",
  "image": "<rect x=\"3.5\" y=\"4.5\" width=\"17\" height=\"15\" rx=\"3\"/><circle cx=\"8.5\" cy=\"9.5\" r=\"1.2\"/><path d=\"m4.5 17 4-4 3.2 3.2 3.5-4 4.3 4.8\"/>",
  "close": "<path d=\"m6.5 6.5 11 11m0-11-11 11\"/>",
  "check": "<path d=\"m5.5 12.5 4.2 4.2 8.8-9\"/>",
  "book": "<path d=\"M12 6C9.7 4.6 7 4.3 4.5 5A1.5 1.5 0 0 0 3.5 6.4v10.8a1.5 1.5 0 0 0 1.9 1.4c2.6-.7 4.6-.1 6.6 1.1 2-1.2 4-1.8 6.6-1.1a1.5 1.5 0 0 0 1.9-1.4V6.4A1.5 1.5 0 0 0 19.5 5C17 4.3 14.3 4.6 12 6Zm0 0v13.7\"/>",
  "refresh": "<path d=\"M19.5 8.5A8 8 0 0 0 5.3 6.7L3.5 10m0-5v5h5m-4 5.5a8 8 0 0 0 14.2 1.8l1.8-3.3m0 5v-5h-5\"/>",
  "wifi": "<path d=\"M3 8.5a14 14 0 0 1 18 0M6.2 12a9 9 0 0 1 11.6 0M9.3 15.5a4.2 4.2 0 0 1 5.4 0M12 19h.01\"/>",
  "home": "<path d=\"m3.5 10 7.2-6.1a2 2 0 0 1 2.6 0l7.2 6.1M6 10.5v7a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-7\"/>",
  "leaks": "<path d=\"M3 12c1.1-1.8 2.5-3.2 4.2-4.3M10.2 6.2C15 5.3 19 8.5 21 12c-.8 1.3-1.9 2.5-3.2 3.5M14.2 17.7C9.5 19 5.3 15.7 3 12M4 4l16 16M10.1 10.1a2.7 2.7 0 0 0 3.8 3.8\"/>",
  "poll": "<path d=\"M4.5 19h15M7 15.5V10m5 5.5V5m5 10.5v-3\"/>",
  "play": "<rect x=\"3.5\" y=\"5\" width=\"17\" height=\"14\" rx=\"3.5\"/><path d=\"M10 9v6l5-3-5-3Z\"/>",
  "people": "<circle cx=\"9\" cy=\"8\" r=\"3\"/><path d=\"M3.5 19v-1.5a5.5 5.5 0 0 1 11 0V19M16 5.2a3 3 0 0 1 0 5.6m1.5 3a4.5 4.5 0 0 1 3 4.2v1\"/>",
  "ban": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"m6 6 12 12\"/>",
  "alive": "<circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"m8.5 12 2.3 2.5 4.7-5\"/>",
  "skull": "<path d=\"M6 14.5a7.5 7.5 0 1 1 12 0v2.8h-3v2.2H9v-2.2H6z\"/><circle cx=\"9\" cy=\"10.8\" r=\".8\"/><circle cx=\"15\" cy=\"10.8\" r=\".8\"/>",
  "shield": "<path d=\"M12 3.5c2.4 1.4 4.8 2.2 7.5 2.5v5c0 4.6-2.6 7.5-7.5 10-4.9-2.5-7.5-5.4-7.5-10V6C7.2 5.7 9.6 4.9 12 3.5Z\"/>",
  "pin": "<path d=\"M19 10.5c0 4.5-4.9 8.8-6.4 10a1 1 0 0 1-1.2 0c-1.5-1.2-6.4-5.5-6.4-10a7 7 0 1 1 14 0Z\"/><circle cx=\"12\" cy=\"10\" r=\"2.3\"/>",
  "item": "<path d=\"m13 4.5 6.5 6.5-6.5 6.5-6.5-6.5L13 4.5ZM6.5 13.5l-3 3L7 20l3-3\"/>",
  "artifact": "<path d=\"m12 3.5 8 4.5v8l-8 4.5L4 16V8l8-4.5ZM4 8l8 4.5L20 8m-8 4.5v8\"/>",
  "spark": "<path d=\"M12 3.5 14 10l6.5 2-6.5 2-2 6.5-2-6.5-6.5-2 6.5-2 2-6.5Z\"/>",
  "more": "<circle cx=\"5.5\" cy=\"12\" r=\"1\"/><circle cx=\"12\" cy=\"12\" r=\"1\"/><circle cx=\"18.5\" cy=\"12\" r=\"1\"/>",
  "settings": "<path d=\"M9.8 4.2 10.5 3h3l.7 1.2 1.4.8 1.5-.1 2.1 2.1-.1 1.5.8 1.4 1.1.7v3l-1.1.7-.8 1.4.1 1.5-2.1 2.1-1.5-.1-1.4.8-.7 1.1h-3l-.7-1.1-1.4-.8-1.5.1-2.1-2.1.1-1.5-.8-1.4L3 13.5v-3l1.1-.7.8-1.4-.1-1.5L6.9 4.8l1.5.1 1.4-.7Z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>",
  "discord": "<path d=\"M5.5 5.5c2-.9 4-.9 4-.9L10.5 6h3l1-1.4s2 0 4 .9c1.5 2.5 2.5 6.5 2.5 10.5a12 12 0 0 1-5.5 3l-1-2.2m-5 0-1 2.2a12 12 0 0 1-5.5-3c0-4 1-8 2.5-10.5ZM7.5 15.5c2.5 1.2 6.5 1.2 9 0\"/><path d=\"M8.5 11.5h.01m7 0h.01\"/>",
  "upload": "<path d=\"M12 15.5V4m-4 4 4-4 4 4M4 14v4.5A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5V14\"/>",
  "film": "<rect x=\"3.5\" y=\"4\" width=\"17\" height=\"16\" rx=\"3\"/><path d=\"M8 4v16m8-16v16M4 9.5h4m-4 5h4m8-5h4m-4 5h4\"/>",
  "grid": "<rect x=\"4\" y=\"4\" width=\"6\" height=\"6\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"6\" height=\"6\" rx=\"1.5\"/><rect x=\"4\" y=\"14\" width=\"6\" height=\"6\" rx=\"1.5\"/><rect x=\"14\" y=\"14\" width=\"6\" height=\"6\" rx=\"1.5\"/>",
  "list": "<path d=\"M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01\"/>",
  "eye": "<path d=\"M3 12c2.4-4 5.4-6 9-6s6.6 2 9 6c-2.4 4-5.4 6-9 6s-6.6-2-9-6Z\"/><circle cx=\"12\" cy=\"12\" r=\"2.5\"/>"
};
function boot(D, icons, leakPath, getLeak, matches, percentages, uploadEstimate) {
  const $ = (s, root = document) => root.querySelector(s),
    main = $('#main'),
    menu = $('#menu'),
    menuButton = $('#menu-button'),
    moreButton = $('#mobile-more'),
    footer = $('#footer'),
    dialog = $('#dialog');
  const e = (s) =>
    String(s ?? '').replace(
      /[&<>"']/g,
      (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
    );
  const icon = (n) =>
    '<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' +
    (icons[n] || icons.arrow) +
    '</svg>';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const read = (k, f) => {
    try {
      return JSON.parse(localStorage.getItem('ul:' + k)) ?? f;
    } catch {
      return f;
    }
  };
  const write = (k, v) => {
    try {
      localStorage.setItem('ul:' + k, JSON.stringify(v));
      return true;
    } catch {
      return false;
    }
  };
  const defaults = { showAccountHeads: true, showThumbnails: true, hideSpoilers: true, topics: [], frequency: 'Instant', previewSpoilers: false };
  let saved = read('saved', []),
    votes = read('votes', {}),
    prefs = read('prefs', defaults);
  if (!Array.isArray(saved)) saved = [];
  if (!votes || typeof votes !== 'object' || Array.isArray(votes)) votes = {};
  if (!prefs || !Array.isArray(prefs.topics)) prefs = { ...defaults };
  prefs = { ...defaults, ...prefs };
  let episodeLimit = 12, wikiLimit = 24, predictionFilter = 'All';
  let viewCounts = Object.create(null), discoveredUploads = [];
  let route = '/',
    filter = 'All',
    creator = 'All',
    wikiFilter = 'All',
    profileTab = 'Overview',
    toastTimer = 0,
    menuOpen = false,
    preview = false;
  let revealed = false,
    compact = read('compact', false);
  const hideLifeStatus = () => prefs.hideSpoilers && !revealed;
  const hideStatus = w => lifeStatusHidden(w,prefs.hideSpoilers,revealed);
  const reveal = () =>
    prefs.hideSpoilers
      ? action(
          'reveal',
          revealed ? 'Hide character status' : 'Reveal character status',
          revealed ? 'close' : 'spark',
          revealed,
        )
      : '';
  const verification = (l) => (l.status === 'Discord' ? 'Discussion' : l.status);
  const isExample = l => l.status === 'Example leak';
  const isReport = l => !isExample(l) && l.status !== 'Theory' && l.status !== 'Discord';
  const identity = (n) => D.creators.find((c) => c[0] === n)?.[1];
  const titleOf = x => x.title;
  function inspect(k) {
    const x = items[k];
    if (!Array.isArray(x)) return '';
    return `<details class="inspect"><summary>${sprite(k)}<span>${e(x[0])}</span>${icon('down')}</summary><p>${e(x[1])}${' · ' + e(x[2])}</p><a class="text-link" href="https://unstable-universe-mc.fandom.com/wiki/${x[3]}" target="_blank" rel="noopener noreferrer">Wiki source ${icon('up')}</a></details>`;
  }

  const nav = [
    ['/', 'Home'],
    ['/leaks', 'Leaks'],
    ['/predictions', 'Predictions'],
    ['/uploads', 'Uploads'],
    ['/wiki', 'Wiki'],
    ['/episodes', 'Episodes'],
    ['/saved', 'Saved'],
    ['/settings', 'Settings'],
    ['/discord', 'Discord'],
  ];
  const mobilePrimary = [['/','Home','home'],['/leaks','Leaks','leaks'],['/episodes','Episodes','film'],['/wiki','Wiki','book']];
  const navIcons={'/':'home','/leaks':'leaks','/predictions':'poll','/uploads':'upload','/wiki':'book','/episodes':'film','/saved':'bookmark','/settings':'settings','/discord':'discord','/search':'search'};
  const legal = [
    ['/terms', 'Terms'],
    ['/privacy', 'Privacy'],
    ['/cookies', 'Cookies'],
    ['/copyright', 'Copyright'],
    ['/credits', 'Credits'],
    ['/contact', 'Contact'],
  ];
  const calendar = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const date = (s) => { const t = Date.parse(s + 'T00:00:00Z'); return Number.isFinite(t) ? calendar.format(t) : 'Undated'; };
  const channel = (n) => Object.values(D.channels).find((c) => c.name === n);
  const theme = (c) =>
    c
      ? '--creator-color:' + e(c.color) + ';--creator-mid:' + e(c.mid) + ';--creator-deep:' + e(c.deep)
      : '';
  const mark=(n,color)=>{
    const k=identity(n),w=findWiki(n);
    const glyph=w?.kind==='Character'?icon('people'):w?.kind==='Faction'?icon('shield'):w?.kind==='Location'?icon('image'):icon('book');
    return '<span class="mark" style="--mark-color:'+e(color||D.channels[k]?.color||'#ddc8ad')+'" aria-hidden="true">'+(w?.kind==='Character'?wikiPortrait(w):'<span class="portrait-fallback">'+glyph+'<span>'+e(n.slice(0,2))+'</span></span>')+'</span>';
  };
  const wikiColors = {'jaden-man':'#b3bdd8',eggchan:'#ead4a5',wifies:'#e1c9e9',lettucek:'#b4ca91',ashswagg:'#ceafd5',clownpierce:'#eda998',princezam:'#e7ca86'};
  const wikiColor=(w)=>D.channels[w?.slug]?.color||wikiColors[w?.slug]||'#d5bfa6';
  const wikiPortrait=(w,{hero=false,person=false}={})=>{
    const valid=approvedMedia(w?.portrait),p=w?.portrait,head=accountHead(w,prefs.showAccountHeads!==false),channelArt=creatorAvatar(w,D.channels),src=valid?p.src:channelArt||head;
    const fallback=(w?.slug==='gambit'?sprite('wemmbu'):'') || (w?.kind==='Character'||person
      ? '<svg viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" opacity=".2" d="M6 3h12v2h2v12h-3v2H7v-2H4V5h2zM4 20h16v2H4z"/><path fill="currentColor" opacity=".7" d="M6 3h12v2H6zM4 5h2v12H4zm14 0h2v12h-2zM7 17h10v2H7zm1-7h2v2H8zm6 0h2v2h-2z"/></svg>'
      : icon({Faction:'people',Location:'pin',Storyline:'book',Item:'item',Artifact:'artifact'}[w?.kind]||'book'));
    return '<span class="wiki-avatar" style="--portrait-color:'+e(wikiColor(w))+'"'+(hero&&!src&&w?.kind==='Character'?' role="img" aria-label="Portrait unavailable"':'')+(!valid&&channelArt?' title="Official YouTube channel avatar"':head&&!valid?' title="Current Minecraft account skin; may differ from the story"':'')+'><span class="wiki-avatar-fallback" aria-hidden="true">'+fallback+'</span>'+
      (src?'<img width="96" height="96" '+(hero?'loading="eager"':'loading="lazy"')+' decoding="async" referrerpolicy="no-referrer"'+(!valid?(channelArt?' class="creator-pfp"'+(head?' data-head-fallback="'+e(head)+'"':''):' class="account-head"'):'')+' src="'+e(src)+'" alt="'+(hero?e(valid?p.alt:w.name+(channelArt?' YouTube channel avatar':' current account skin')):'')+'">':'')+'</span>';
  };
  const button = (href, label, ic = '', kind = '') =>
    `<a class="button ${kind}" href="${e(href)}">${ic ? icon(ic) : ''}${e(label)}</a>`;
  const action = (name, label, ic = '', pressed) =>
    `<button class="button" data-action="${e(name)}"${pressed === undefined ? '' : ` aria-pressed="${pressed}"`}>${ic ? icon(ic) : ''}${e(label)}</button>`;
  const heading = (t, d) =>
    `<div class="page-heading"><h1>${e(t)}</h1>${d ? `<p class="muted">${e(d)}</p>` : ''}</div>`;
  const page = (c) => `<div class="page wrap">${c}</div>`;

  const uncertainty=(label='Not Confirmed')=>'<span class="uncertainty-pill">'+e(label)+'</span>';
  const section = (title, href, inner) =>
    `<section class="section"><div class="section-head"><h2>${e(title)}</h2>${href ? `<a href="${e(href)}">View all</a>` : ''}</div>${inner}</section>`;
  // Ad placements remain disabled until monetization is approved.

  const empty = (t, d, href = '', label = 'Explore leaks', ic = 'search') =>
    `<div class="empty">${icon(ic)}<h2>${e(t)}</h2><p>${e(d)}</p>${href ? button(href, label, 'arrow', 'primary') : ''}</div>`;
  const searchbox = (id, value = '', placeholder = 'Search leaks, characters, predictions…') =>
    `<label class="searchbox">${icon('search')}<span class="sr-only">Search</span><input id="${id}" type="search" value="${e(value)}" placeholder="${e(placeholder)}" autocomplete="off"></label>`;
  const filterButtons = (items, current, name) =>
    `<div class="filterbar" aria-label="${e(name)}">${items.map((v) => `<button data-${name}="${e(v)}" aria-pressed="${v === current}">${name==='wiki-filter'&&v!=='All'?icon(({Character:'people',Faction:'people',Location:'pin',Storyline:'book',Item:'item',Artifact:'artifact'})[v]||'book'):''}${e(v)}</button>`).join('')}</div>`;
  function leakRow(l) {
    return `<a class="archive-row" href="${leakPath(l)}">${mark(l.creator)}<div class="grow"><div class="meta"><span class="${l.access === 'discord' ? 'exclusive' : isExample(l) ? 'example-label' : l.status === 'Unconfirmed' ? 'uncertainty-pill' : ''} inline">${l.access === 'discord' ? icon('lock') : ''}${e(!isExample(l)&&l.status==='Unconfirmed'?'Not Confirmed':verification(l))}${l.access === 'discord' ? ' · Discord' : ''}</span><span>${e(l.creator)}</span><time datetime="${e(l.date)}">${date(l.date)}</time></div><span class="row-title">${e(titleOf(l))}</span><p>${e(l.summary)}</p></div>${icon(l.access === 'discord' ? 'lock' : 'arrow')}</a>`;
  }
  const leakList = (ls) =>
    ls.map(leakRow).join('') || empty('Nothing found', 'Try another search or clear your filters.');
  const statusMark = (w) => {
    if (!w.status || hideStatus(w)) return '';
    const s = w.status.toLowerCase(),
      type = s.includes('banned')
        ? 'banned'
        : s.includes('dead') || s.includes('deceased')
          ? 'dead'
          : s === 'alive'
            ? 'alive'
            : s.includes('unknown')
              ? 'unknown'
              : 'other';
    return (
      '<span class="character-status status-' +
      type +
      '">' +
      icon({ alive: 'alive', banned: 'ban', dead: 'skull', unknown: 'alert', other: 'alert' }[type]) +
      e(w.status) +
      '</span>'
    );
  };
  const protagonist = w=>isProtagonist(w,D.creators);
  const wikiRow = (w) =>
    '<a class="wiki-entry" href="/wiki/' +
    e(w.slug) +
    '" style="' +
    theme(D.channels[w.slug]) +
    '">' +
    entityImage(w) +
    '<div class="grow"><span class="row-title">' +
    e(w.name) +
    '</span><span class="meta">' +
    e(protagonist(w) ? 'Protagonist' : w.directoryOnly ? (w.roster?.group||'Cast entry') : w.role || w.roster?.group || w.kind) +
    '</span>' +
    statusMark(w) +
    '</div><span class="entry-arrow">' +
    icon('arrow') +
    '</span></a>';
  // Group linked entities by their documented type, rather than presenting a wall of identical cards.
  function loreGroups(rows) {
    const unique=[...new Map(rows.map(w=>[w.slug,w])).values()];
    const groups=[['Characters',['Character']],['Factions & kingdoms',['Faction']],['Places',['Location']],['Items & artifacts',['Item','Artifact']],['Storylines',['Storyline']]];
    const known=new Set(groups.flatMap(g=>g[1]));
    return '<div class="lore-groups">'+[...groups.map(([name,kinds])=>[name,unique.filter(w=>kinds.includes(w.kind))]),['Other entries',unique.filter(w=>!known.has(w.kind))]].filter(([,entries])=>entries.length).map(([name,entries])=>'<section class="lore-group"><h3>'+e(name)+' <span class="lore-count">'+entries.length+'</span></h3><div class="wiki-list">'+entries.map(wikiRow).join('')+'</div></section>').join('')+'</div>';
  }
  const uploadRange=(v)=>{
    if(!v)return 'Not enough history';
    const from=new Date(v.start+'T00:00:00Z'),to=new Date(v.end+'T00:00:00Z');
    if(!Number.isFinite(+from)||!Number.isFinite(+to))return 'Unavailable';
    return from.getTime()===to.getTime()?calendar.format(from):calendar.formatRange?calendar.formatRange(from,to):calendar.format(from)+' – '+calendar.format(to);
  };
  const videoHref = (v) =>
    v.id
      ? 'https://www.youtube.com/watch?v=' + encodeURIComponent(v.id)
      : v.source ||
        'https://unstable-universe-mc.fandom.com/wiki/Special:Search?query=' +
          encodeURIComponent(v.title);
  const episodeById = new Map(
    Object.values(D.channels)
      .flatMap((c) => c.videos || [])
      .filter((v) => v.id)
      .map((v) => [v.id, v]),
  );
  const rosterByEpisode = new Map();
  for (const w of D.wiki) for (const {episodeId} of w.roster?.credits || []) {
    if (!rosterByEpisode.has(episodeId)) rosterByEpisode.set(episodeId, []);
    rosterByEpisode.get(episodeId).push(w);
  }
  const episodeLink = (v) =>
    '<a href="/episodes/' + e(v.id) + '">' + e(titleOf(v)) + ' ' + viewLabel(v) + ' ' + icon('arrow') + '</a>';
  const allEpisodes = [...episodeById.values()].sort((a, b) =>
    (b.date || '').localeCompare(a.date || ''),
  );
  const norm = (s) =>
    String(s || '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');
  const baseName = (s) =>
    String(s || '')
      .replace(/\s*\([^)]*\)\s*$/, '')
      .trim();
  const findWiki=wikiIndex(D.wiki);
  const loreTerms = new Map(D.wiki.map(w => [w.slug, [
    w.roster?.group, ...(w.roster?.credits || []).flatMap(c => [c.group,episodeById.get(c.episodeId)?.title]),
    ...(w.history || []).flatMap(h => [h.title,h.summary,h.arc,h.season]),
    ...(w.equipment || []).map(item => item.name)
  ].filter(Boolean).join(' ')]));
  const wikiMatches=(w,q)=>!q||[w.name,w.ign,w.slug,w.kind,...wikiAliases(w),loreTerms.get(w.slug),w.description,w.role,hideStatus(w)?'':w.status,...(w.affiliations||[]).map(a=>relationRecord(a,'affiliation',findWiki).name)].filter(Boolean).join(' ').toLowerCase().includes(q.toLowerCase());
  const episodeMatches = (v, q) =>
    !q ||
    [
      titleOf(v),
      v.summary,
      v.premise,
      ...(v.research?.chapters||[]).flatMap(c=>[c.title,c.summary]),
      ...(v.uploadNotes?.credits.flatMap(g=>g.names) || []),
      ...(rosterByEpisode.get(v.id) || []).map(w => w.name),
      D.channels[v.uploader]?.name,
      ...(v.characters || []).map((s) => D.wiki.find((w) => w.slug === s)?.name || s),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
      .includes(q.toLowerCase());
  const videoThumb = (v, eager = false) => {
    const c = D.channels[v.uploader],
      pos = c?.videos.findIndex((x) => x.id === v.id);
    const id = /^[\w-]{11}$/.test(v.id || '') ? v.id : '';
    const thumb = id && prefs.showThumbnails !== false
      ? '<img class="youtube-thumb" data-video-id="' + e(id) + '" data-quality="0" loading="' + (eager ? 'eager' : 'lazy') + '" decoding="async" referrerpolicy="no-referrer" src="https://i.ytimg.com/vi/' + e(id) + '/maxresdefault.jpg" alt="">'
      : '';
    return `<span class="episode-thumb" style="${theme(c)};--crop:${(pos * 29 + 13) % 100}%">${thumb}${sprite(v.uploader)}<span class="folio">${pos >= 0 ? '#' + (c.videos.length - pos) : ''}</span></span>`;
  };
  const videoRow = (v) =>
    '<a class="video-row" href="/episodes/' +
    e(v.id) +
    '">' +
    videoThumb(v) +
    '<div class="grow"><strong>' +
    e(titleOf(v)) +
    '</strong><span class="meta">' +
    (v.date ? date(v.date) : 'Episode guide') + ' · YouTube ' + viewLabel(v) +
    '</span></div>' +
    icon('arrow') +
    '</a>';
  const viewCount=v=>Object.hasOwn(viewCounts,v.id)?viewCounts[v.id]:null;
  const compactViews=new Intl.NumberFormat('en',{notation:'compact',maximumFractionDigits:1});
  const viewText=n=>compactViews.format(n)+' views';
  const viewLabel=v=>'<span class="episode-views" data-view-id="'+e(v.id)+'"'+(viewCount(v)===null?' hidden':' title="'+e(viewCount(v).toLocaleString('en')+' views')+'"')+'>'+ (viewCount(v)===null?'':e(viewText(viewCount(v))))+'</span>';
  const popularityAvailable=()=>Object.keys(viewCounts).length>0;
  async function loadViews(){
    try{
      const response=await fetch('/episode-views.json',{cache:'no-cache'});
      if(!response.ok)return;
      const snapshot=await response.json(),age=Date.now()-Date.parse(snapshot.checkedAt);
      if(!Number.isFinite(age)||age< -86400000||age>30*86400000||!snapshot.views)return;
      viewCounts=Object.fromEntries(Object.entries(snapshot.views).filter(([id,n])=>episodeById.has(id)&&Number.isSafeInteger(n)&&n>=0));
      for(const node of main.querySelectorAll('[data-view-id]')){const n=viewCounts[node.dataset.viewId];node.hidden=n===undefined;node.textContent=n===undefined?'':viewText(n);if(n!==undefined)node.title=n.toLocaleString('en')+' views';}
      discoveredUploads=(Array.isArray(snapshot.uploads)?snapshot.uploads:[]).filter(v=>v&&/^[\w-]{11}$/.test(v.id)&&!episodeById.has(v.id)&&D.channels[v.creator]?.handle&&typeof v.title==='string'&&Number.isFinite(Date.parse(v.publishedAt)));
      const pending=main.querySelector('[data-discovered-uploads]');
      if(pending)pending.innerHTML=discoveredUploadRows(pending.dataset.discoveredUploads);
      const order=$('#episode-order');
      if(order){for(const opt of order.options)if(['popular','unpopular'].includes(opt.value))opt.disabled=!popularityAvailable();refreshSelect(order);if(['popular','unpopular'].includes(order.value))updateEpisodes(false,true);}
    }catch{/* unavailable statistics must never become zero views */}
  }
  const episodeCreatorArt=v=>{const src=creatorAvatar({slug:v.uploader},D.channels);return src?'<img class="episode-creator-avatar" width="18" height="18" loading="lazy" decoding="async" referrerpolicy="no-referrer" alt="" src="'+e(src)+'">':'';};
  const videoCard = (v) =>
    '<a class="episode-card" href="/episodes/'+e(v.id)+'">'+videoThumb(v)+
    '<div class="episode-copy"><strong>'+e(titleOf(v))+'</strong><div class="episode-byline">'+
    '<span class="episode-creator-meta">'+episodeCreatorArt(v)+'<span>'+e(D.channels[v.uploader]?.name||'Episode')+' · '+(v.date?date(v.date):'Undated')+'</span></span>'+viewLabel(v)+'</div></div></a>';
  const uploadHistory = (c) => episodeBrowser(false);
  function episodeBrowser(filters = false) {
    return (
      '<div class="episode-browser"><div class="browse-controls">' +
      searchbox('episode-search', route === '/episodes' ? new URLSearchParams(location.search).get('q') || '' : '', 'Search episodes…') +
      (filters||new Set(episodeCollection().map(v=>v.uploader)).size>1
        ? '<label class="browse-field">Creator <select id="episode-creator"><option value="All">All creators</option>' +
          D.creators.filter(c=>episodeCollection().some(v=>v.uploader===c[1])).map((c) => '<option value="' + e(c[1]) + '">' + e(c[0]) + '</option>').join('') +
          '</select></label>'
        : '') +
      (route.startsWith('/wiki/') && D.channels[route.split('/')[2]]?.videos?.length ? '<label class="browse-field">Type<select id="episode-type"><option value="all">All episodes</option><option value="own">Own uploads</option><option value="other">Other appearances</option></select></label>' : '') + '<label class="browse-field">Year<select id="episode-year"><option value="">All years</option>' +
      [
        ...new Set(
          episodeCollection()
            .map((v) => v.date?.slice(0, 4))
            .filter(Boolean),
        ),
      ]
        .sort()
        .reverse()
        .map((y) => '<option>' + y + '</option>')
        .join('') +
      '</select></label><label class="browse-field">Order <select id="episode-order"><option value="new">Newest first</option><option value="old">Oldest first</option><option value="popular"'+(popularityAvailable()?'':' disabled')+'>Most popular</option><option value="unpopular"'+(popularityAvailable()?'':' disabled')+'>Least popular</option></select></label></div><div id="episode-results" aria-live="polite"></div></div>'
    );
  }
  function episodeCollection() {
    if (route === '/episodes') return allEpisodes;
    if (route.startsWith('/uploads/')) return D.channels[route.split('/')[2]]?.videos || [];
    const w = D.wiki.find((x) => route === '/wiki/' + x.slug);
    if (w) {
      if (profileTab === 'Episodes' || profileTab === 'Appearances') return profileEpisodes(w,D.channels,episodeById);
    }
    return [];
  }
  function updateEpisodes(reset = false, restoreList = false) {
    const el = $('#episode-results');
    if (!el) return;
    if (reset) episodeLimit = 12;
    const q = $('#episode-search')?.value.trim() || '',
      f = $('#episode-creator')?.value || 'All',
      order = $('#episode-order')?.value || 'new',
      type = $('#episode-type')?.value || 'all',
      year = $('#episode-year')?.value || '',
      owner = route.split('/')[2];
    const list = episodeCollection()
      .filter(
        (v) =>
          (f === 'All' || v.uploader === f) &&
          (type === 'all' || (type === 'own') === (v.uploader === owner)) &&
          (!year || v.date?.startsWith(year)) &&
          episodeMatches(v, q),
      )
      .sort((a,b)=>{
        if(order==='popular'||order==='unpopular'){const av=viewCount(a),bv=viewCount(b);if(av===null||bv===null){if(av!==bv)return av===null?1:-1;}else if(av!==bv)return order==='popular'?bv-av:av-bv;}
        return order==='old'?(a.date||'').localeCompare(b.date||''):(b.date||'').localeCompare(a.date||'');
      });
    const grid = $('.episode-grid', el);
    if (!reset && grid && grid.childElementCount < episodeLimit && !restoreList) {
      const start = grid.childElementCount;
      grid.insertAdjacentHTML('beforeend', list.slice(start, episodeLimit).map(videoCard).join(''));
      $('.results-count', el).textContent = grid.childElementCount + ' of ' + list.length + ' episodes';
      grid.children[start]?.focus();
      if (list.length <= episodeLimit) $('.load-more', el)?.remove();
      return;
    }
    el.innerHTML = list.length
      ? '<div class="results-count">' +
        Math.min(list.length, episodeLimit) +
        ' of ' +
        list.length +
        ' episodes</div><div class="episode-grid">' +
        list.slice(0, episodeLimit).map(videoCard).join('') +
        '</div>' +
        (list.length > episodeLimit
          ? '<div class="load-more"><button class="button secondary" data-more-episodes>Load more ' +
            icon('down') +
            '</button></div>'
          : '')
      : empty('No matching episodes', 'Try another search or creator.');
  }
  function originalCredits(v) {
    if (!v.uploadNotes) return '';
    const {credits,checkedAt} = v.uploadNotes;
    return '<details class="chapter"><summary>Video credits</summary>'+
      '<p class="small muted">Selected names from the creator’s description. A production credit doesn’t confirm a character appearance.</p>'+
      credits.map(g=>'<h3>'+e(g.role)+'</h3><p class="episode-summary">'+e(g.names.join(' · '))+'</p>').join('')+
      profileSource(videoHref(v),'Original upload')+' <span class="small muted">Checked '+e(date(checkedAt))+'</span></details>';
  }
  // Native chapter disclosures work with keyboard, touch and without extra client state.
  const chapterSummary=(title,time)=>'<summary><span class="chapter-label">'+(time?'<span class="chapter-time">'+e(time)+'</span>':'')+'<span>'+e(title)+'</span></span>'+icon('down')+'</summary>';
  function episodeChapters(v) {
    if(v.research?.chapters?.length){const base='https://www.youtube.com/watch?v='+encodeURIComponent(v.research.sourceVideoId||v.id);const seconds=s=>s.split(':').reduce((n,x)=>n*60+Number(x),0);return section('Detailed episode chapters','','<ol class="lore-history">'+v.research.chapters.map((c,i)=>'<li><details class="episode-chapter"'+(i===0?' open':'')+'>'+chapterSummary(c.title,c.start+' – '+c.end)+'<div class="chapter-body"><p>'+e(c.summary)+'</p>'+profileSource(base+'&t='+seconds(c.start)+'s','Watch from '+c.start)+'</div></details></li>').join('')+'</ol>');}
    if (v.summary && !v.research?.chapterId) return '';
    return D.wiki.filter(w=>w.kind==='Storyline'&&(!v.research?.chapterId||w.slug===v.research.chapterId)).map(w=>{
      const history = historyRows(w).filter(h=>h.episodeId===v.id || h.episodeIds?.includes(v.id));
      return history.length ? section(w.name,'/wiki/'+w.slug,historyEntries({history},v.id)) : '';
    }).join('');
  }

  let researchCatalogPromise=null;
  function getResearchCatalog(){
    if(!researchCatalogPromise)researchCatalogPromise=fetch('/research/catalog.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Unavailable');return r.json();}).then(r=>{if(![1,2].includes(r.schema)||!Array.isArray(r.entries)||!Array.isArray(r.documents)||!Array.isArray(r.episodes))throw Error('Invalid archive');return r;}).catch(err=>{researchCatalogPromise=null;throw err;});
    return researchCatalogPromise;
  }
  function researchDirectory(){
    return page('<a class="backlink" href="/wiki">'+icon('back')+' Wiki</a>'+heading('Research archive','Explore the episode reports and source documents.')+'<div data-catalog-panel role="region" aria-label="Research archive"><p role="status">Loading research index…</p></div>');
  }
  const researchEpisodeHref=(id,index)=>'/episodes/'+e(id)+(Number.isInteger(index)?'?section='+index:'');
  const researchEntryHref=row=>'/wiki/research/'+encodeURIComponent(row.id);
  function catalogRef(row){
    const v=episodeById.get(row.episodeId);if(!v)return '';
    return '<article class="catalog-reference"><a class="catalog-episode" href="'+researchEpisodeHref(row.episodeId,row.section)+'">'+videoThumb(v)+'<span><strong>'+e(titleOf(v))+'</strong><small>Episode '+e(v.wikiEpisodeNumber||v.archiveReport?.episodeNumber||'')+'</small></span>'+icon('arrow')+'</a>'+(row.excerpt?'<p>'+e(row.excerpt)+'</p>':'')+'</article>';
  }
  function catalogDocumentTitle(path){
    const name=path.split('/').at(-1).replace(/\.md$/,'').replace(/^\d+_/,'').replaceAll('_',' ');
    const batch=path.match(/batch_(\d+)/);return (batch?'Batch '+Number(batch[1])+' · ':'')+name.charAt(0).toUpperCase()+name.slice(1);
  }
  async function loadResearchDirectory(node){
    try{
      const catalog=await getResearchCatalog();if(!node.isConnected)return;
      const suffix=route.slice('/wiki/research'.length).replace(/^\//,'');
      const params=new URLSearchParams(location.search);
      if(suffix.startsWith('document/')){
        const index=Number(suffix.split('/')[1]),path=catalog.documents[index];
        if(!Number.isInteger(index)||!path||!/^research\/sources\/[a-zA-Z0-9_./-]+\.md$/.test(path)||path.includes('..'))throw Error('Unknown source');
        const res=await fetch('/'+path);if(!res.ok)throw Error('Source unavailable');const raw=await res.text();if(!node.isConnected)return;
        node.innerHTML='<a class="backlink" href="/wiki/research?kind=Documents">'+icon('back')+' All documents</a><h2>'+e(catalogDocumentTitle(path))+'</h2><p class="small muted">Original contributor document. Statements may need reconciliation.</p><div class="catalog-document">'+researchBody(raw)+'</div>';return;
      }
      if(suffix){
        const row=catalog.entries.find(x=>x.id===suffix);if(!row)throw Error('Unknown research entry');
        node.innerHTML='<a class="backlink" href="/wiki/research?kind='+encodeURIComponent(row.kind)+'">'+icon('back')+' Research index</a><article class="catalog-profile"><span class="uncertainty-pill">Reported reference</span><h2>'+e(row.label)+'</h2><p class="muted small">'+e(row.kind)+' · '+new Set(row.refs.map(r=>r.episodeId)).size+' referenced episodes. These are source labels, not independently confirmed appearances.</p>'+(row.match?button('/wiki/'+row.match,'Open wiki entry','book','secondary'):'')+'<div class="catalog-references">'+row.refs.map(catalogRef).join('')+'</div></article>';return;
      }
      const kinds=['All','Location','Character','Faction','Item','Episodes','Documents'];
      let kind=kinds.includes(params.get('kind'))?params.get('kind'):'All',limit=36,q=params.get('q')||'',episode=params.get('episode');
      const filterEpisode=episodeById.get(episode);
      node.innerHTML='<p class="small muted">'+e(catalog.disclosure)+'</p><div class="catalog-counts">'+catalog.counts.episodes+' episodes · '+catalog.counts.documents+' source documents'+(catalog.counts.sections?' · '+catalog.counts.sections.toLocaleString('en')+' research sections':'')+'</div>'+(filterEpisode?'<p>References from <strong>'+e(titleOf(filterEpisode))+'</strong> <a class="lore-inline" href="/wiki/research">Clear episode</a></p>':'')+searchbox('research-query',q,'Search research…')+'<div class="filterbar catalog-filters" aria-label="Research type">'+kinds.map(k=>'<button type="button" data-catalog-kind="'+k+'" aria-pressed="'+(k===kind)+'">'+e(({Location:'Places',Character:'Characters',Faction:'Factions',Item:'Items'})[k]||k)+'</button>').join('')+'</div><div class="catalog-results" aria-live="polite"></div>';
      const results=node.querySelector('.catalog-results');
      function draw(){
        const match=s=>!q||String(s||'').toLowerCase().includes(q.toLowerCase());
        let rows=[];
        if(kind==='Episodes'){rows=catalog.episodes.filter(x=>(!filterEpisode||x.id===episode)&&match([x.number,titleOf(episodeById.get(x.id)),...(x.sectionTitles||[])].join(' '))).map(x=>({html:videoRow(episodeById.get(x.id))}));}
        else if(kind==='Documents'){rows=catalog.documents.map((path,i)=>({path,i})).filter(x=>match(catalogDocumentTitle(x.path))).map(x=>({html:'<a class="catalog-row" href="/wiki/research/document/'+x.i+'">'+icon('book')+'<span><strong>'+e(catalogDocumentTitle(x.path))+'</strong><small>Contributor source document</small></span>'+icon('arrow')+'</a>'}));}
        else rows=catalog.entries.filter(row=>(kind==='All'||row.kind===kind)&&(!filterEpisode||row.refs.some(r=>r.episodeId===episode))&&match(row.label)).map(row=>({html:'<a class="catalog-row" href="'+researchEntryHref(row)+'">'+icon(({Location:'pin',Character:'people',Faction:'shield',Item:'item'})[row.kind]||'book')+'<span><strong>'+e(row.label)+'</strong><small>'+e(row.kind)+' · '+new Set(row.refs.map(r=>r.episodeId)).size+' episode references'+(row.match?' · Wiki entry linked':'')+'</small></span>'+icon('arrow')+'</a>'}));
        results.innerHTML='<p class="small muted">'+rows.length+' results</p>'+rows.slice(0,limit).map(x=>x.html).join('')+(rows.length>limit?'<button type="button" class="button catalog-more">Show more</button>':'')+(!rows.length?'<p>No matching research labels. The full episode reports remain available under Episodes.</p>':'');
        results.querySelector('.catalog-more')?.addEventListener('click',()=>{limit+=36;draw();});
      }
      node.querySelector('#research-query').addEventListener('input',ev=>{q=ev.target.value;limit=36;draw();});
      node.querySelectorAll('[data-catalog-kind]').forEach(b=>b.addEventListener('click',()=>{kind=b.dataset.catalogKind;limit=36;node.querySelectorAll('[data-catalog-kind]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));draw();}));
      draw();
    }catch{if(node.isConnected){node.innerHTML='<p>Research index unavailable.</p><a class="button" href="/episodes">Browse episode reports</a> <button class="button" type="button">Retry</button>';node.querySelector('button').addEventListener('click',()=>loadResearchDirectory(node));}}
  }

  function researchBody(value){
    const inline=s=>e(s).replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/`([^`]+)`/g,'<span class="research-code">$1</span>');
    return String(value||'').split(/\n\s*\n/).filter(s=>s.trim()).map(block=>{
      const lines=block.split('\n').filter(l=>l.trim());
      if(lines.length>1&&lines.every(l=>/^\s*\|/.test(l))){
        return '<div class="research-table"><table>'+lines.filter(l=>!/^\s*\|[\s|:-]+\|\s*$/.test(l)).map((l,i)=>'<tr>'+l.trim().replace(/^\||\|$/g,'').split('|').map(x=>'<'+(i?'td':'th')+'>'+inline(x.trim())+'</'+(i?'td':'th')+'>').join('')+'</tr>').join('')+'</table></div>';
      }
      return '<div class="research-paragraph">'+lines.map(l=>/^#{1,6}\s+/.test(l)?'<h3>'+inline(l.replace(/^#{1,6}\s+/,''))+'</h3>':/^\s*[-*]\s+/.test(l)?'<div class="research-bullet">'+inline(l.replace(/^\s*[-*]\s+/,''))+'</div>':'<p>'+inline(l)+'</p>').join('')+'</div>';
    }).join('');
  }
  async function loadArchivePanel(node){
    if(!node||node.dataset.loaded==='true'||node.dataset.loading==='true')return;
    const vid=node.dataset.archiveEpisode,slug=node.dataset.archiveEntity;
    if(vid&&!/^[\w-]{11}$/.test(vid)||slug&&!/^[a-z0-9-]+$/.test(slug)||!vid&&!slug)return;
    node.dataset.loading='true';node.textContent='Loading research…';
    try{
      const res=await fetch('/research/'+(vid?'episodes/'+vid:'entities/'+slug)+'.json');
      if(!res.ok)throw Error('Unavailable');const r=await res.json();if(!node.isConnected)return;
      if(vid){
        if(!Array.isArray(r.sections))throw Error('Invalid report');
        const requested=new URLSearchParams(location.search).get('section'),target=requested===null?-1:Number(requested),groups=[];for(const [index,s] of r.sections.entries()){if(s.level===2||!groups.length)groups.push({title:s.title,sections:[],index});groups.at(-1).sections.push({...s,index});}
        node.innerHTML='<p class="small muted">'+e(r.disclosure||'Contributor report')+'</p>'+groups.map(g=>'<details class="chapter report-section"'+(g.sections.some(s=>s.index===target)||target<0&&/chronological plot|chronology \(key events\)/i.test(g.title)&&!episodeById.get(vid)?.research?.chapters?.length?' open':'')+'><summary>'+e(g.title)+' '+icon('down')+'</summary>'+g.sections.map((s,i)=>'<div id="report-section-'+s.index+'" class="report-part">'+(i?'<h3>'+e(s.title)+'</h3>':'')+researchBody(s.body)+'</div>').join('')+'</details>').join('');
        if(target>=0)requestAnimationFrame(()=>node.querySelector('#report-section-'+target)?.scrollIntoView({block:'start'}));
      }else{
        if(!Array.isArray(r.references))throw Error('Invalid references');
        const groups=new Map();for(const row of r.references){if(!episodeById.has(row.episodeId))continue;if(!groups.has(row.episodeId))groups.set(row.episodeId,[]);groups.get(row.episodeId).push(row);}
        node.innerHTML=[...groups].map(([id,rows])=>'<details class="chapter report-section"><summary>'+e(titleOf(episodeById.get(id)))+' '+icon('down')+'</summary>'+profileEpisodeFact(episodeById.get(id))+rows.map(x=>researchBody(x.text)).join('')+'</details>').join('')||'<p class="muted">No matched references.</p>';
      }
      node.dataset.loaded='true';
    }catch{if(node.isConnected){node.innerHTML='<p class="muted">Research unavailable.</p><button class="button" type="button">Retry</button>';node.querySelector('button').addEventListener('click',()=>loadArchivePanel(node));}}
    finally{delete node.dataset.loading;}
  }
  document.addEventListener('toggle',event=>{const t=event.target;if(t.matches?.('[data-research-disclosure]')&&t.open)loadArchivePanel(t.querySelector('[data-archive-episode]'));},true);
  function episodeResearch(v){
    const r=v.research;if(!r)return '';
    const stamp=s=>s.split(':').reduce((n,x)=>n*60+Number(x),0);
    const timed=s=>profileSource('https://www.youtube.com/watch?v='+encodeURIComponent(r.sourceVideoId||v.id)+'&t='+stamp(s)+'s',s);
    return '<section class="profile-block"><h2>Research notes</h2><p class="small muted">'+e(r.disclosure)+'</p>'+
    (r.mentions?.length?'<h3>Mentioned characters</h3><ul class="research-list">'+r.mentions.map(x=>'<li><a href="/wiki/'+e(x.slug)+'">'+e(findWiki(x.slug)?.name||x.slug)+'</a> — '+e(x.detail)+' '+timed(x.time)+'</li>').join('')+'</ul>':'')+
    (r.details?.length?'<h3>Additional details</h3><ul class="research-list">'+r.details.map(([time,detail])=>'<li>'+e(detail)+' '+timed(time)+'</li>').join('')+'</ul>':'')+
    (r.unresolved?.length?'<details class="chapter"><summary>Unresolved names and details '+icon('down')+'</summary><ul class="research-list">'+r.unresolved.map(([name,time,detail])=>'<li><strong>'+e(name)+'</strong> — '+e(detail)+' '+timed(time)+'</li>').join('')+'</ul></details>':'')+'</section>';
  }
  function episodeDetail(v) {
    const c = D.channels[v.uploader],
      characters = (v.characters || []).map(findWiki).filter(Boolean),
      related = (v.relatedIds || []).map(findWiki).filter(w=>w&&!characters.some(c=>c.slug===w.slug)),
      list = c?.videos || [],
      i = list.findIndex((x) => x.id === v.id),
      prev = list[i + 1],
      next = i > 0 ? list[i - 1] : null;
    const special = characters.filter((w) => w.latestSpecialAppearance?.id === v.id);
    return page(
      '<div class="episode-detail"><a class="backlink" href="/episodes">' +
        icon('back') +
        ' Episodes</a><div class="episode-hero" style="' +
        theme(c) +
        '">' +
        '<a class="episode-feature-media" href="'+e(videoHref(v))+'" target="_blank" rel="noopener noreferrer" aria-label="Watch '+e(titleOf(v))+' on YouTube">'+videoThumb(v,true)+'<span class="episode-media-action">'+icon('play')+' Watch episode</span></a><div class="episode-feature-copy"><div class="episode-owner">' +
        mark(c?.name || 'Episode') +
        '<a href="/wiki/' +
        e(v.uploader) +
        '">' +
        e(c?.name || 'Creator') +
        '</a><span>' +
        date(v.date) + ((v.uploadNotes?.runtime||v.research?.duration||v.archiveReport?.duration) ? ' · '+e(v.uploadNotes?.runtime||v.research?.duration||v.archiveReport?.duration) : '') + (v.wikiEpisodeNumber ? ' · Episode '+e(v.wikiEpisodeNumber) : '') +
        '</span>'+viewLabel(v)+'</div><h1>' +
        e(titleOf(v)) +
        '</h1><div class="row"><a class="button primary" href="' +
        e(videoHref(v)) +
        '" target="_blank" rel="noopener noreferrer">' +
        icon('play') +
        ' Watch on YouTube</a><a class="button secondary" href="' +
        e(v.source || D.wikiSource) +
        '" target="_blank" rel="noopener noreferrer">' +
        icon('book') +
        ' Wiki source</a></div></div></div>' +
        (v.canonNote ? '<p class="special-note">'+e(v.canonNote)+' '+profileSource(v.source)+'</p>' : '') +
        (v.summary
          ? section('What happened', '', '<p class="episode-summary">' + e(v.summary) + (v.summarySource ? ' '+profileSource(v.summarySource, 'Story source') : '')+'</p>')
          : '') +
        (v.premise && !v.summary ? section('Episode premise', '', '<p class="episode-summary">' + e(v.premise) + (v.uploadNotes?' '+profileSource(videoHref(v),'Original upload'):'') + '</p>') : '') +
        episodeChapters(v) + (v.archiveReport?'<section class="profile-block"><h2>Episode research</h2><p class="small muted">Contributor report: detailed plot, characters, places, equipment, connections and uncertainty notes.</p><a class="button" href="/wiki/research?episode='+e(v.id)+'">'+icon('search')+' Browse related research</a><details class="chapter archive-research" data-research-disclosure open><summary>Full episode dossier '+icon('down')+'</summary><div data-archive-episode="'+e(v.id)+'" role="status">Loading episode research…</div></details></section>':'')+
        (characters.length
          ? section('Characters in this episode','',reveal()+'<div class="wiki-list episode-cast">'+characters.map(wikiRow).join('')+'</div>')
          : '') +
        (related.length ? section('Explore the lore', '', loreGroups(related)) : '') +
        (v.research?'<details class="episode-evidence chapter"><summary>Research notes &amp; evidence '+icon('down')+'</summary>'+episodeResearch(v)+'</details>':'')+originalCredits(v)+
        (rosterByEpisode.has(v.id) ? '<details class="chapter cast-directory"><summary>Roster credits ('+rosterByEpisode.get(v.id).length+')</summary>'+
          '<p class="small muted">The member directory lists these names here. A listing alone doesn’t verify an on-screen appearance. '+directoryLink()+'</p>'+
          '<div class="wiki-list">'+rosterByEpisode.get(v.id).map(wikiRow).join('')+'</div></details>' : '') +
        (special.length
          ? '<div class="special-note">' +
            special.map((w) => e(w.name) + ' — ' + e(w.latestSpecialAppearance.label)).join('<br>') +
            '<p>Special appearances do not change the character’s documented status.</p></div>'
          : '') +
        (prev || next
          ? section(
              'Keep watching',
              '',
              '<div class="episode-neighbors">' +
                (prev
                  ? '<div><span class="meta">Previous episode</span>' + videoRow(prev) + '</div>'
                  : '') +
                (next ? '<div><span class="meta">Next episode</span>' + videoRow(next) + '</div>' : '') +
                '</div>',
            )
          : '') +
        '<div class="profile-source"><p class="small muted">Episode records adapted from the Unstable Universe Wiki. ' +
        (v.articleVerifiedAt
          ? 'Article reviewed ' + date(v.articleVerifiedAt) + '.'
          : 'Listed in the episode index; full plot details not yet reviewed.') +
        ' <a href="' +
        e(v.source || D.wikiSource) +
        '" target="_blank" rel="noopener noreferrer">Source</a> · <a href="' +
        e(D.encyclopediaAttribution.licenseUrl) +
        '" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a></p></div></div>',
    );
  }
  function cadence(c,now=Date.now()) {
    const dates=[...new Set(c.videos.map(v=>Date.parse(v.date)).filter(t=>Number.isFinite(t)&&t<=now))].sort((a,b)=>b-a).slice(0,9);
    const gaps=dates.slice(1).map((d,i)=>(dates[i]-d)/86400000).reverse();
    if(!gaps.length)return '<p class="muted small">Not enough documented uploads to chart.</p>';
    const max=Math.max(...gaps,1);
    return '<div class="cadence" role="img" aria-label="Recent upload gaps in days, oldest first: '+e(gaps.join(', '))+'">'+gaps.map(g=>'<span aria-hidden="true" style="--height:'+Math.round(g/max*52)+'px"><span class="gap-value">'+g+'</span></span>').join('')+'</div><p class="cadence-caption">Days between uploads · oldest first</p>';
  }
  const uploadCard=(c)=>{
    const info=D.channels[c[1]],now=Date.now(),forecast=uploadEstimate(info.videos,now);
    const latest=info.videos.filter(v=>Number.isFinite(Date.parse(v.date))&&Date.parse(v.date)<=now).sort((a,b)=>Date.parse(b.date)-Date.parse(a.date))[0];
    const days=latest?Math.floor((now-Date.parse(latest.date))/86400000):null;
    const age=days===null?'':days===0?'Uploaded today':days===1?'1 day ago':days+' days ago';
    return '<article class="upload creator-card" style="'+theme(info)+'"><a class="creator-head" href="/uploads/'+e(c[1])+'">'+mark(c[0],c[2])+'<div class="grow"><strong class="row-title">'+e(c[0])+'</strong><span class="meta">'+info.videos.length+' indexed episodes</span></div>'+icon('arrow')+'</a>'+
      '<div class="estimate"><div class="estimate-heading"><span class="estimate-label">'+(forecast?.overdue?'Previous estimated window':'Estimated next upload')+'</span>'+(forecast?uncertainty():'')+'</div><strong>'+e(uploadRange(forecast))+'</strong><p class="estimate-caption">'+(forecast?(forecast.overdue?'Window passed · no announced date':'Based on recent upload history'):'More documented uploads are needed')+'</p></div>'+
      (latest?'<div class="upload-latest"><div class="upload-latest-heading"><h3>Latest indexed episode</h3><span>'+e(age)+'</span></div>'+videoRow(latest)+'</div>':'')+
      '<details class="upload-details" data-upload-key="'+e(c[1])+'"><summary><span>Upload history</span>'+icon('down')+'</summary><div class="upload-history-content">'+(forecast?'<p class="small muted">Estimate based on '+forecast.count+' recent gaps between episodes.</p>':'')+cadence(info,now)+'</div></details></article>';
  };
  function pollCard(p) {
    const v = votes[p.slug];
    const related=findWiki(({ 'forge-return':'forge','world-destroyer':'world-destroyer','mafia-return':'mafia' })[p.slug]);
    const details = route === '/predictions/' + p.slug;
    return (
      '<article class="poll" data-poll="' +
      e(p.slug) +
      '"><div class="prediction-meta">'+(related?'<a class="prediction-topic" href="/wiki/'+e(related.slug)+'">'+wikiPortrait(related)+'<span>'+e(related.name)+'</span></a>':'')+uncertainty()+'</div><h2>' +
      e(p.question) +
      '</h2><div class="poll-options">' +
      ['Yes', 'No']
        .map(
          (opt) =>
            '<button class="vote vote-' +
            opt.toLowerCase() +
            '" data-vote="' +
            opt +
            '" data-poll-id="' +
            e(p.slug) +
            '" aria-pressed="' +
            (v === opt) +
            '"><span>' +
            opt +
            '</span><span class="vote-indicator">' +
            (v === opt ? icon('check') : '') +
            '</span></button>',
        )
        .join('') +
      '</div><div class="poll-bottom"><span class="small muted" data-vote-message aria-live="polite">' +
      (v ? 'Your pick: ' + e(v) : 'What’s your pick?') +
      '</span>' +
      (details
        ? button('/predictions', 'All predictions', 'back')
        : `<a class="text-link" href="/predictions/${e(p.slug)}" aria-label="Open prediction">${icon('arrow')}</a>`) +
      '</div>' +
      '' +
      '</article>'
    );
  }
  const timeline = (events) =>
    `<ol class="timeline">${events.map((ev) => `<li><time datetime="${e(ev.date)}">${date(ev.date)}</time><div><h3>${e(ev.title)}</h3><p>${e(ev.desc)}</p>${ev.id ? `<a class="text-link" href="/l/${ev.id}">View discovery ${icon('arrow')}</a>` : ''}</div></li>`).join('')}</ol>`;
  // Original game-inspired pixel symbols, not extracted game textures.
  const heroGlyphs={
    universe:'<path fill="currentColor" d="M2 3h12v3h2v8H0V6h2z"/><path fill="#101112" opacity=".55" d="M0 8h16v6H0z"/><path fill="#fff" opacity=".28" d="M2 3h12v3H2z"/><path fill="currentColor" d="M2 8h3v3H2zm7 2h3v2H9z"/>',
    forge:'<path fill="currentColor" d="M1 3h14v3h-2v2H9v3h3v3H4v-3h3V8H3V6H1z"/><path fill="#fff" opacity=".35" d="M1 3h14v2H1z"/><path fill="#101112" opacity=".42" d="M4 12h8v2H4z"/>',
    destroyer:'<path fill="#a94c3b" d="M1 1h14v14H1z"/><path fill="#f2a093" d="M1 1h14v2H1zM2 3h2v2H2zm4 0h2v2H6zm4 0h2v2h-2zM2 12h2v2H2zm4 0h2v2H6zm4 0h2v2h-2z"/><path fill="#fff0e5" d="M1 5h14v6H1z"/><path fill="#41211c" d="M2 6h3v1H4v3H3V7H2zM6 6h1v4H6zM8 6h1v4H8zM7 7h1v2H7zM10 6h3v1h-1v3h-1V7h-1z"/>',
    invisibility:'<path fill="#c9cdd4" d="M6 1h4v1h2v5h-2v1h2v1h2v2h1v4h-2v-4h-2v4H9v-4H7v4H5v-4H3v4H1v-4h1V9h2V8h2V7H4V2h2z"/><path fill="#f4f5f7" d="M6 2h4v1h1v3h-1v1H6V6H5V3h1zM5 9h6v2H9v3H7v-3H5z"/><path fill="#8d929d" d="M1 11h2v4H1zm12 0h2v4h-2zM5 13h2v2H5zm4 0h2v2H9z"/>',
    null:'<path fill="#92949a" d="M4 1h8v1h2v2h1v9h-2v2H3v-2H1V4h1V2h2z"/><path fill="#0b0b0d" d="M4 2h8v1h2v10h-2v1H4v-1H2V4h2z"/><path fill="#25262a" d="M4 2h8v1H4zm8 1h2v10h-2z"/><path fill="#080809" d="M4 4h8v8H4z"/>',
    story:'<path fill="currentColor" d="M1 2h5v1h2v1h1V3h2V2h4v11h-5v1H6v-1H1z"/><path fill="#101112" opacity=".6" d="M7 5h2v8H7zM3 5h3v1H3zm0 3h3v1H3zm7-3h3v1h-3zm0 3h3v1h-3z"/>'
  };
  const heroPhrases=[
    {prefix:'',topic:'Unstable Universe',glyph:'universe',color:'#b8d69b'},
    {prefix:' about the',topic:'Forge',glyph:'forge',color:'#edbc87'},
    {prefix:' about the',topic:'World Destroyer',glyph:'destroyer',color:'#f2a093'},
    {prefix:' about the',topic:'Invisible Mafia',glyph:'invisibility',color:'#ffffff'},
    {prefix:' about',topic:'NULL',glyph:'null',color:'#09090b'},
    {prefix:' the',topic:'whole story',glyph:'story',color:'#e9d3a0'},
  ];
  const heroGlyph=name=>'<svg viewBox="0 0 16 16" class="hero-glyph" aria-hidden="true" focusable="false" shape-rendering="crispEdges">'+heroGlyphs[name]+'</svg>';
  const heroTiming={initialHold:1700,hold:1850,erase:18,type:42,gap:120};
  let heroTimer=0,heroObserver=null;
  function stopHero(){clearTimeout(heroTimer);heroObserver?.disconnect();heroObserver=null;$('.hero h1')?.classList.remove('hero-running');}
  function home() {
    const reports = D.leaks.filter(isReport),
      featured = reports.length ? reports : D.leaks.filter(isExample),
      first = featured[0],
      bg =
        D.config.heroImage && !D.config.heroImage.includes('placeholder')
          ? ` style="--hero-image:url('${e(D.config.heroImage)}')"`
          : '';
    return `<section class="hero"${bg}><div class="hero-inner"><h1 aria-label="Know Unstable Universe" data-caret="topic"><span class="hero-lead" aria-hidden="true">Know<span id="hero-prefix"></span></span><span class="hero-line" aria-hidden="true" style="--topic-color:${heroPhrases[0].color}"><span id="hero-topic-icon" class="hero-topic-icon">${heroGlyph(heroPhrases[0].glyph)}</span><span class="hero-topic" id="hero-topic">Unstable Universe</span></span></h1><p>Leaks, theories and upload updates from across Unstable Universe.</p><div class="hero-actions">${button('/leaks', 'Explore leaks', 'leaks', 'primary')}${button('/wiki', 'Explore the wiki', 'book', 'secondary')}</div></div><a class="hero-down" href="#discoveries" aria-label="Scroll to latest leaks">${icon('down')}</a></section><div class="wrap home-content" id="discoveries">${first ? section(reports.length ? 'Latest leaks' : 'Example leaks', '/leaks', `<div class="feature-layout"><a class="feature-main" href="${leakPath(first)}"><div class="feature-copy"><div class="meta"><span class="${isExample(first) ? 'example-label' : first.status==='Unconfirmed'?'uncertainty-pill':''}">${e(!isExample(first)&&first.status==='Unconfirmed'?'Not Confirmed':verification(first))}</span><span>${e(first.creator)}</span></div><h3>${e(titleOf(first))}</h3><p>${e(first.summary)}</p><span class="feature-link inline">${isExample(first) ? 'View example' : 'Read leak'} ${icon('arrow')}</span></div></a><div>${leakList(featured.slice(1, 4))}</div></div>`) : ''}${section(
      'Protagonists',
      '/wiki',
      '<div class="cast">' +
        D.wiki
          .filter((w) => protagonist(w))
          .map(wikiRow)
          .join('') +
        '</div>',
    )}${section('Upcoming uploads', '/uploads', `<div class="upload-grid">${D.creators.map(uploadCard).join('')}</div>`)}${section('Predictions', '/predictions', `<div class="home-polls">${D.polls.slice(0, 2).map(pollCard).join('')}</div>`)}${section('Latest episodes', '/episodes', '<div class="episode-grid">' + allEpisodes.slice(0, 3).map(videoCard).join('') + '</div>')}${section(
      'Factions & stories',
      '/wiki',
      `<div class="wiki-list">${D.wiki
        .filter((w) => w.kind === 'Faction'||w.kind === 'Storyline').slice(0,6)
        .map(wikiRow)
        .join('')}</div>`,
    )}${D.config.discordUrl ? section('Community', '', button(D.config.discordUrl, 'Join Discord', 'up')) : ''}</div>`;
  }
  function startHero() {
    clearTimeout(heroTimer);
    const prefix=$('#hero-prefix'),topic=$('#hero-topic'),glyph=$('#hero-topic-icon');
    if(!prefix||!topic||!glyph)return;
    const line=topic.parentElement,headline=line.parentElement;
    headline.classList.add('hero-running');
    let i=0,pos=heroPhrases[0].topic.length,erasing=true,painted=-1;
    const paint=()=>{
      const p=heroPhrases[i],count=Math.max(0,pos-p.prefix.length);
      const lead=p.prefix.slice(0,pos),word=p.topic.slice(0,count);
      if(prefix.textContent!==lead)prefix.textContent=lead;
      if(topic.textContent!==word)topic.textContent=word;
      if(painted!==i){line.style.setProperty('--topic-color',p.color);line.dataset.glyph=p.glyph;glyph.innerHTML=heroGlyph(p.glyph);painted=i;}
      if(glyph.hidden!==(count===0))glyph.hidden=count===0;
      const caret=count>0?'topic':'prefix';if(headline.dataset.caret!==caret)headline.dataset.caret=caret;
    };
    paint();
    if(reduced.matches||document.hidden){headline.classList.remove('hero-running');return;}
    const tick=()=>{
      if(!prefix.isConnected||reduced.matches||document.hidden||route!=='/')return;
      const p=heroPhrases[i],length=p.prefix.length+p.topic.length;
      if(erasing){
        if(pos>0){pos--;paint();heroTimer=setTimeout(tick,heroTiming.erase);}
        else{i=(i+1)%heroPhrases.length;erasing=false;paint();heroTimer=setTimeout(tick,heroTiming.gap);}
      }else if(pos<length){pos++;paint();heroTimer=setTimeout(tick,heroTiming.type);}
      else{erasing=true;heroTimer=setTimeout(tick,heroTiming.hold);}
    };
    heroTimer=setTimeout(tick,heroTiming.initialHold);
  }
  function mountHero(){
    stopHero();
    const hero=$('.hero');if(!hero)return;
    if(typeof IntersectionObserver==='function'){
      const headline=$('.hero h1',hero);
      if(!headline)return;
      heroObserver=new IntersectionObserver(entries=>{if(!headline.isConnected)return;if(entries[0]?.isIntersecting)startHero();else{clearTimeout(heroTimer);headline.classList.remove('hero-running');}},{threshold:0.05});
      heroObserver.observe(headline);
    }else startHero();
  }
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopHero();else if(route==='/')mountHero();});
  reduced.addEventListener('change',()=>{if(route==='/'){if(reduced.matches)startHero();mountHero();}});
  function archive() {
    return page(
      heading('Leaks', 'Reports, clearly labeled examples and community theories.') +
        '<div class="leak-notice"><strong>' + (D.leaks.some(isReport) ? 'About example leaks' : 'No real leak reports published yet.') + '</strong><p>Example leaks are fictional demonstrations. Theories and Discord discussions are not confirmed reports.</p></div>' +
        searchbox('leak-search', new URLSearchParams(location.search).get('q') || '', 'Search leaks…') +
        filterButtons(['All', 'Example leaks', 'Theories', 'Public', 'Discord exclusive'], filter, 'filter') +
        `<div class="browse-controls"><label class="browse-field">Creator <select id="creator-filter"><option value="All">All creators</option>${D.creators.map((c) => `<option ${creator === c[0] ? 'selected' : ''}>${e(c[0])}</option>`).join('')}</select></label><label class="browse-field">Verification<select id="verification"><option value="">Any status</option>${[...new Set(D.leaks.map(verification))].map((s) => '<option>' + e(s) + '</option>').join('')}</select></label><label class="browse-field">Order<select id="leak-order"><option>Newest</option><option>Oldest</option></select></label></div><div class="with-rail" style="margin-top:24px"><div><div id="leak-results" aria-live="polite"></div></div></div>`,
    );
  }
  function updateArchive() {
    const target = $('#leak-results');
    if (!target) return;
    const q = $('#leak-search').value.trim();
    const list = D.leaks.filter(
      (l) =>
        (!$('#verification').value || verification(l) === $('#verification').value) &&
        matches(l, q) &&
        (filter === 'All' || (filter === 'Example leaks' ? isExample(l) : filter === 'Theories' ? l.status === 'Theory' : filter === 'Public' ? l.access === 'public' : l.access === 'discord')) &&
        (creator === 'All' || l.creator === creator),
    );
    list.sort((a, b) => b.date.localeCompare(a.date));
    if ($('#leak-order').value === 'Oldest') list.reverse();
    target.innerHTML = filter === 'All' && list.length ? [['Reports', list.filter(isReport)], ['Example leaks', list.filter(isExample)], ['Theories', list.filter(l => l.status === 'Theory')], ['Community discussions', list.filter(l => l.status === 'Discord')]].filter(([, rows]) => rows.length).map(([title, rows]) => section(title, '', leakList(rows))).join('') : leakList(list);
  }
  function leakDetail(l) {
    const isLocked = l.access === 'discord';
    const similar = D.leaks
      .filter((x) => x.id !== l.id && (x.creator === l.creator || x.topic === l.topic))
      .slice(0, 3);
    return page(`<a class="backlink" href="/leaks">${icon('back')} Leaks</a><div class="with-rail"><article class="article"><div class="article-head"><div class="meta"><span class="${isLocked ? 'exclusive' : isExample(l) ? 'example-label' : l.status === 'Unconfirmed' ? 'uncertainty-pill' : ''} inline">${isLocked ? icon('lock') : ''}${e(!isExample(l)&&l.status==='Unconfirmed'?'Not Confirmed':verification(l))}</span><span>${e(l.creator)}</span><time datetime="${e(l.date)}">${date(l.date)}</time></div><h1>${e(titleOf(l))}</h1><div class="row">${action('save:' + l.id, saved.includes(l.id) ? 'Saved' : 'Save', 'bookmark', saved.includes(l.id))}${action('share:' + l.id, 'Share', 'share')}</div></div>
${isExample(l) ? '<div class="leak-notice"><strong>Fictional example, not a real leak</strong><p>No evidence, eyewitness or actual event is claimed.</p></div>' : ''}
${
  isLocked
    ? `<div class="evidence">${icon('lock')}<h2>Only on Discord</h2>${D.config.discordUrl ? button(D.config.discordUrl, 'Continue on Discord', 'up', 'primary') : '<p>The invite isn’t available yet.</p>'}</div>`
    : isExample(l)
      ? `<p>${e(l.summary)}</p><p>${e(l.body)}</p><div class="leak-notice"><strong>Evidence not available</strong><p>A real report requires verified evidence, source permission, a recording date and authenticity checks.</p></div>`
    : `<p>${e(l.summary)}</p><p>${e(l.body)}</p>${l.spoiler && !l.spoiler.startsWith('No confirmed') ? '<p>' + e(l.spoiler) + '</p>' : ''}
${l.source ? button(l.source, 'Source', 'up') : ''}${gallery(l)}`
}
${section('In the wiki', '', [findWiki(l.creator), findWiki(l.topic)].filter(Boolean).map(wikiRow).join(''))}
${similar.length ? section('Related discoveries', '', leakList(similar)) : ''}</article></div>`);
  }
  const gallery = mountViewer(dialog, main, e, icon, reduced);

  function predictionResults(){
    const ps=D.polls.filter(p=>predictionFilter==='All'||(predictionFilter==='Your picks'?!!votes[p.slug]:!votes[p.slug]));
    return ps.length?ps.map(pollCard).join(''):empty('Nothing here yet',predictionFilter==='Your picks'?'Make a prediction to see it here.':'You have answered every prediction.');
  }
  function predictions(slug) {
    const ps=slug?D.polls.filter(p=>p.slug===slug):D.polls;
    if(!ps.length)return missing();
    const answered=D.polls.filter(p=>!!votes[p.slug]).length;
    return page('<div class="prediction-page">'+(slug?'<a class="backlink" href="/predictions">'+icon('back')+' Predictions</a>':'')+
      heading(slug?'Prediction':'Predictions',slug?'':'What do you think happens next?')+
      (slug?'':'<div class="prediction-progress"><div><strong data-pick-count>'+answered+' of '+D.polls.length+'</strong><span> predictions answered</span></div><progress max="'+D.polls.length+'" value="'+answered+'"></progress></div>'+filterButtons(['All','Unanswered','Your picks'],predictionFilter,'prediction-filter'))+
      '<div class="prediction-grid" id="prediction-results">'+(slug?ps.map(pollCard).join(''):predictionResults())+'</div><p class="prediction-note">Your choices are saved on this device, not counted as community votes.</p></div>');
  }
  function discoveredUploadRows(slug){
    const rows=discoveredUploads.filter(v=>!slug||v.creator===slug);
    if(!rows.length)return '';
    return section('New channel uploads','', '<p class="muted small upload-verification">'+uncertainty('Series Not Confirmed')+' <span>Detected on YouTube.</span></p>'+rows.map(v=>'<a class="video-row" href="https://www.youtube.com/watch?v='+e(v.id)+'" target="_blank" rel="noopener noreferrer">'+videoThumb({...v,uploader:v.creator})+'<div class="grow"><strong>'+e(v.title)+'</strong><span class="meta">'+e(D.channels[v.creator].name)+' · '+e(date(v.publishedAt.slice(0,10)))+(Number.isSafeInteger(v.views)&&v.views>=0?' · '+e(viewText(v.views)):'')+(v.live?' · Live':'')+' · YouTube</span></div>'+icon('up')+'</a>').join(''));
  }
  function uploads(slug) {
    const cs = slug ? D.creators.filter((c) => c[1] === slug) : D.creators;
    if (!cs.length) return missing();
    const info = slug ? D.channels[slug] : null;
    const history = info
      ? section('Episodes', '', uploadHistory(info))
      : section(
          'Latest episodes',
          '/episodes',
          '<div class="episode-grid">' + allEpisodes.slice(0, 6).map(videoCard).join('') + '</div>',
        );
    return page(
      (slug ? '<a class="backlink" href="/uploads">' + icon('back') + ' Uploads</a>' : '') +
        heading(slug ? cs[0][0] : 'Uploads', slug ? '' : 'See the latest episodes and when each creator might return.') +
        '<div data-discovered-uploads="'+e(slug||'')+'">'+discoveredUploadRows(slug)+'</div><div class="upload-grid upload-directory">' +
        cs.map(uploadCard).join('') +
        '</div><details class="estimate-method"><summary>How are upload estimates calculated? ' +
        icon('down') +
        '</summary><p>We use the middle range of up to eight recent gaps between documented Unstable SMP episodes. This is historical cadence, not an announced date or probability. Dates follow the <a href="' +
        e(D.encyclopediaAttribution.episodeIndex) +
        '" target="_blank" rel="noopener noreferrer">wiki episode index</a>; unrelated videos are excluded.</p></details>' +
        history,
    );
  }
  function rosterFilter(field,label,values) {
    return '<label class="browse-field">'+label+'<select id="wiki-'+field+'"><option value="All">All</option>'+
      [...new Set(values.filter(Boolean))].sort().map(x=>'<option>'+e(x)+'</option>').join('')+'</select></label>';
  }
  const wikiKinds=()=>['All',...new Set(D.wiki.map(w=>w.kind))];
  const wikiTitle=k=>({Character:'Characters',Location:'Locations',Storyline:'Storylines',Faction:'Factions',Item:'Items',Artifact:'Artifacts',Concept:'Concepts'}[k]||k);
  function wiki() {
    const count=D.wiki.filter(w=>w.kind==='Character').length;
    return page('<div class="wiki-discover">'+heading('Wiki','Explore the people, places and stories of Unstable Universe.')+
      '<div class="wiki-summary"><span><strong>'+count+'</strong> Characters</span><span><strong>'+D.wiki.filter(w=>w.kind==='Location').length+'</strong> Locations</span><a href="/episodes"><strong>'+allEpisodes.length+'</strong> Episodes</a></div>'+
      '<a class="chronology-feature" href="/wiki/research">'+icon('book')+'<span><strong>Research archive</strong><span>Places, people, objects, episode reports and source documents.</span></span>'+icon('arrow')+'</a>'+
      (findWiki('story-chronology')?'<a class="chronology-feature" href="/wiki/story-chronology">'+icon('book')+'<span><strong>Follow the story</strong><span>Explore the chronology, from the beginning.</span></span>'+icon('arrow')+'</a>':'')+
      '<div class="wiki-searchbar">'+searchbox('wiki-search','','Search names, aliases or factions…')+'<button class="button" data-action="compact">'+icon(compact?'grid':'list')+(compact?'Grid view':'List view')+'</button></div>'+
      filterButtons(wikiKinds(),wikiFilter,'wiki-filter')+
      '<details class="wiki-refine"><summary>Refine results '+icon('down')+'</summary><div class="browse-controls">'+
      '<label class="browse-field">Status <select id="wiki-status"><option value="All">All statuses</option>'+[...new Set(D.wiki.filter(w=>w.kind==='Character').map(w=>w.status).filter(Boolean))].sort().map(s=>'<option>'+e(s)+'</option>').join('')+'</select></label>'+
      rosterFilter('subtype','Subcategory',D.wiki.map(wikiSubcategory))+rosterFilter('role','Cast group',D.wiki.map(w=>w.roster?.group))+
      rosterFilter('season','Roster season',D.wiki.flatMap(w=>w.roster?.credits.map(c=>c.group)||[]))+
      '<label class="browse-field">Sort by <select id="wiki-sort"><option value="default">Featured</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option></select></label></div><div class="row">'+reveal()+'<button class="button" data-action="wiki-reset">Clear filters</button></div></details>'+
      '<div id="wiki-results" aria-live="polite"></div></div>');
  }
  function updateWiki(){
    const el=$('#wiki-results');if(!el)return;
    el.classList.toggle('compact',compact);
    const characterScope=wikiFilter==='All'||wikiFilter==='Character';
    const sub=$('#wiki-subtype'),available=[...new Set(D.wiki.filter(w=>wikiFilter==='All'||w.kind===wikiFilter).map(wikiSubcategory))].sort(),oldSub=sub.value;
    if(JSON.stringify([...sub.options].map(o=>o.value))!==JSON.stringify(['All',...available])){sub.replaceChildren(new Option('All subcategories','All'),...available.map(x=>new Option(x,x)));sub.value=available.includes(oldSub)?oldSub:'All';refreshSelect(sub);}
    $('#wiki-status').parentElement.hidden=hideLifeStatus()||!characterScope;
    $('#wiki-role').parentElement.hidden=!characterScope;$('#wiki-season').parentElement.hidden=!characterScope;
    const role=characterScope?$('#wiki-role').value:'All',season=characterScope?$('#wiki-season').value:'All',
      q=$('#wiki-search').value.trim(),status=hideLifeStatus()||!characterScope?'All':$('#wiki-status').value,sort=$('#wiki-sort').value;
    const rows=D.wiki.filter(w=>(wikiFilter==='All'||w.kind===wikiFilter)&&(sub.value==='All'||wikiSubcategory(w)===sub.value)&&(status==='All'||w.status===status)&&(role==='All'||w.roster?.group===role)&&(season==='All'||w.roster?.credits.some(c=>c.group===season))&&wikiMatches(w,q));
    if(sort==='az'||sort==='za')rows.sort((a,b)=>(sort==='az'?1:-1)*a.name.localeCompare(b.name));
    else if(q){const rank=w=>[w.name,w.ign,...wikiAliases(w)].some(s=>String(s||'').toLowerCase().startsWith(q.toLowerCase()))?0:1;rows.sort((a,b)=>rank(a)-rank(b));}
    if(!rows.length){el.innerHTML=empty('Nothing found','Try another name or clear your filters.');return;}
    const group=(title,items,k,limit=8)=>items.length?'<section class="wiki-group"><div class="section-head"><h2>'+e(title)+' <span class="count">'+items.length+'</span></h2>'+(items.length>limit?'<button class="wiki-category-link" data-wiki-filter="'+e(k)+'">View all</button>':'')+'</div><div class="'+(title==='Protagonists'?'cast':'wiki-list directory')+'">'+items.slice(0,limit).map(wikiRow).join('')+'</div></section>':'';
    const overview=wikiFilter==='All'&&sub.value==='All'&&!q&&status==='All'&&role==='All'&&season==='All'&&sort==='default';
    el.innerHTML=overview?group('Protagonists',rows.filter(w=>protagonist(w)),'Character',4)+group('Characters',rows.filter((w) => w.kind === 'Character' && !protagonist(w)),'Character',12)+
      ['Storyline','Faction','Location','Item','Artifact',...wikiKinds().filter(k=>!['All','Character','Storyline','Faction','Location','Item','Artifact'].includes(k))].map(k=>group(wikiTitle(k),rows.filter(w=>w.kind===k),k,6)).join(''):
      '<div class="results-count">'+Math.min(wikiLimit,rows.length)+' of '+rows.length+' entries</div><div class="wiki-list directory">'+rows.slice(0,wikiLimit).map(wikiRow).join('')+'</div>'+(rows.length>wikiLimit?'<div class="load-more"><button class="button" data-more-wiki>Load more '+icon('down')+'</button></div>':'');
  }
  function loreProse(value,w,extra=[]){
    const ids=[...(w?.relatedIds||[]),...extra,...(w?.relationships||[]).map(r=>r.targetId||r.name),...(w?.affiliations||[]).map(r=>typeof r==='string'?r:r.targetId||r.name),...(w?.history||[]).flatMap(r=>r.relatedIds||[])];
    return loreSegments(value,ids.map(findWiki).filter(x=>x&&x.slug!==w?.slug)).map(p=>p.slug?'<a class="lore-inline" href="/wiki/'+e(p.slug)+'">'+e(p.text)+'</a>':e(p.text)).join('');
  }
  function entityEpisode(w){
    if(!w||w.kind==='Character')return null;
    return episodeById.get(w.debutEpisodeId)||profileEpisodes(w,D.channels,episodeById).at(-1)||episodeById.get(w.reportedEpisodeIds?.[0])||(w.history||[]).map(r=>episodeById.get(r.episodeId||r.episodeIds?.[0])).find(Boolean)||allEpisodes.find(v=>v.relatedIds?.includes(w.slug))||null;
  }
  function entityImage(w){
    const v=entityEpisode(w);return w.kind==='Character'||approvedMedia(w.portrait)||!v?wikiPortrait(w):'<span class="wiki-entity-preview" title="Related episode thumbnail: '+e(titleOf(v))+'">'+videoThumb(v)+'</span>';
  }
  function profileNotes(w,key,title){
    const rows=w[key]||[];return rows.length?'<section class="profile-block"><h2>'+title+'</h2><ul class="lore-notes">'+rows.map(x=>'<li>'+loreProse(x.text,w)+' '+profileSource(x.source)+'</li>').join('')+'</ul></section>':'';
  }
  function trimDisplay(w){
    if(!w.trimSets?.length)return '';
    const color=x=>/^#[0-9a-f]{6}$/i.test(x)?x:'#888888';
    return '<section class="profile-block"><h2>Armor trims</h2><p class="small muted">Illustrative rank comparison from the supplied wiki reference, not exact textures.</p><div class="trim-grid">'+w.trimSets.map(t=>'<details class="trim-set"><summary><span class="armor-figure" style="--trim:'+color(t.color)+';--chest-trim:'+color(t.chest)+'" aria-hidden="true"><svg viewBox="0 0 64 96" class="armor-svg"><path d="M17 5H47V28H40V18H24V28H17Z M9 33H21V62H9Z M43 33H55V62H43Z M24 30H40L45 53 38 60H26L19 53Z M19 62H30V78H19Z M34 62H45V78H34Z M17 80H30V92H17Z M34 80H47V92H34Z" fill="#393a40" stroke="#62636a"/><path d="M18 10H46M12 36V56M52 36V56M21 65V75M43 65V75M19 84H28M36 84H45" stroke="var(--trim)" stroke-width="4"/><path d="M23 37L32 46 41 37M25 52H39" stroke="var(--chest-trim)" stroke-width="4"/></svg></span><strong>'+e(t.name)+'</strong>'+icon('down')+'</summary><p>'+e(t.detail)+'</p>'+profileSource(t.source,'Trim reference')+'</details>').join('')+'</div></section>';
  }
  const profileSource=(url,label='Source')=>/^https:\/\//.test(url||'')?'<a class="fact-source" href="'+e(url)+'" target="_blank" rel="noopener noreferrer">'+e(label)+' '+icon('up')+'</a>':'';
  const citeFact=(w,key)=>profileSource(w.citations?.[key]||w.source);
  const refs=w=>(w.affiliations||[]).map(v=>relationRecord(v,'affiliation',findWiki));
  const historyRows=w=>(w.history||[]).filter(r=>r?.title||r?.summary);
  const galleryRows=w=>(w.gallery||[]).filter(approvedMedia).filter((m,i,a)=>m.src!==w.portrait?.src&&a.findIndex(x=>x.src===m.src)===i);
  const equipmentRows=w=>(w.equipment||[]).filter(r=>r?.name||r?.targetId);
  const directoryLink = () => profileSource(D.memberDirectory.url, 'All Members');
  function rosterNotes(w) {
    if (!w.roster) return '';
    const {group,credits,article} = w.roster;
    const labels = {new:'New member',returning:'Returning member',listed:'Listed'};
    return '<details class="chapter cast-directory"><summary>Cast directory</summary>'+
      (group?'<p>'+e(group)+'</p>':'')+
      (credits.length?'<p class="small muted">These listings track introductions and returns. They don’t establish a debut or a full appearance history.</p>'+
        '<ul class="credit-list">'+credits.map(c=>{
          const v = episodeById.get(c.episodeId);
          return '<li><span class="small muted">'+e([c.group,labels[c.kind],D.channels[v.uploader].name,date(v.date)].join(' · '))+'</span>'+episodeLink(v)+'</li>';
        }).join('')+'</ul>':'')+
      directoryLink()+' '+profileSource(article,'Character article')+'</details>';
  }
  function linkedChapters(w) {
    const arcs = D.wiki.filter(x=>x.kind==='Storyline' && x.slug!=='story-chronology' && historyRows(x).length);
    if (w.slug==='story-chronology') {
      return '<section class="profile-block"><h2>Explore by season</h2><p class="small muted">Perspectives can overlap. Chapters follow each arc’s own sequence.</p>'+
        [...new Set(arcs.map(x=>x.history[0].season))].sort().map(season=>
          '<h3>'+e(season)+'</h3>'+arcs.filter(x=>x.history[0].season===season).sort((a,b)=>w.relatedIds.indexOf(a.slug)-w.relatedIds.indexOf(b.slug)).map(x=>
            '<details class="chapter"><summary>'+e(x.name)+'</summary>'+historyEntries(x)+profileSourceInternal(x)+'</details>').join('')).join('')+'</section>';
    }
    const chapters = D.wiki.filter(x=>x!==w && (x.kind!=='Character' || w.directoryOnly))
      .map(x=>[x,historyRows(x).filter(h=>h.relatedIds?.includes(w.slug))]).filter(([,rows])=>rows.length);
    return chapters.length?'<section class="profile-block"><h2>In the story</h2>'+chapters.map(([x,rows])=>
      '<details class="chapter"'+(w.directoryOnly?' open':'')+'><summary>'+e(x.name)+'</summary>'+historyEntries({history:rows})+profileSourceInternal(x)+'</details>').join('')+'</section>':'';
  }
  const profileSourceInternal = w => '<a class="fact-source" href="/wiki/'+e(w.slug)+'">Read '+e(w.name)+' '+icon('arrow')+'</a>';
  const profileSectionName=w=>({Faction:'Operations',Storyline:'Chronology'}[w.kind]||'History');
  function profileContext(w){
    const related=[...new Map((w.relatedIds||[]).map(findWiki).filter(x=>x&&x.slug!==w.slug).map(x=>[x.slug,x])).values()];
    const relations=groupRelations(w,findWiki);
    const lead=(w.leadership?.length?w.leadership.map(r=>({person:findWiki(r.targetId||r.name),label:r.detail||'Leader',state:r.state,source:r.source})):relations.flatMap(g=>g.records.filter(r=>/\bleader\b/i.test(r.detail||'')).map(r=>({person:findWiki(g.targetId||g.name),label:r.detail||'Leader',state:r.state,source:r.source})))).filter(r=>r.person);
    const members=w.kind==='Faction'?D.wiki.filter(x=>x.kind==='Character'&&refs(x).some(r=>r.targetId===w.slug)):[], leaders=new Set(lead.map(x=>x.person.slug));
    const connected=(title,rows)=>rows.length?'<section class="entity-context-section"><h2>'+e(title)+'</h2><div class="entity-people">'+rows.map(wikiRow).join('')+'</div></section>':'';
    if(w.kind==='Faction'){
      const named=[['current','Current leadership'],['former','Former leadership'],['other','Documented leadership']].map(([state,title])=>{const rows=lead.filter(r=>state==='other'?!['former','current'].includes(r.state):r.state===state);return rows.length?'<section class="entity-context-section"><h2>'+title+'</h2><div class="entity-leadership">'+rows.map(({person,label,source})=>'<article><a class="entity-person" href="/wiki/'+e(person.slug)+'">'+wikiPortrait(person)+'<span><strong>'+e(person.name)+'</strong><span class="meta">'+e(label)+'</span></span>'+icon('arrow')+'</a>'+profileSource(source)+'</article>').join('')+'</div></section>':'';}).join('');
      const allies=relations.filter(g=>g.records.some(r=>r.type==='ally')&&!leaders.has(g.targetId)).map(g=>findWiki(g.targetId)).filter(Boolean);
      const opponents=relations.filter(g=>g.records.some(r=>r.type==='enemy')).map(g=>findWiki(g.targetId)).filter(Boolean);
      return named+connected('Current members',members.filter(x=>!leaders.has(x.slug)&&refs(x).some(r=>r.targetId===w.slug&&r.state==='current')))+connected('Former members',members.filter(x=>!leaders.has(x.slug)&&refs(x).some(r=>r.targetId===w.slug&&r.state==='former')))+connected('Documented members & affiliates',members.filter(x=>!leaders.has(x.slug)&&!refs(x).some(r=>r.targetId===w.slug&&['former','current'].includes(r.state))))+connected('Allies',allies)+connected('Opponents',opponents)+connected('Technology & equipment',related.filter(x=>['Item','Artifact'].includes(x.kind)))+connected('Territory & associated places',related.filter(x=>x.kind==='Location'));
    }
    if(w.kind==='Location')return connected('People & factions',related.filter(x=>['Character','Faction'].includes(x.kind)))+connected('Connected places',related.filter(x=>x.kind==='Location'));
    if(['Item','Artifact'].includes(w.kind)){
      const owners=D.wiki.filter(x=>x.kind==='Character'&&equipmentRows(x).some(r=>findWiki(r.targetId||r.name)?.slug===w.slug));
      return connected('Documented users & owners',owners)+connected('Associated lore',related.filter(x=>x.kind!=='Character'));
    }
    return '';
  }
  function profile(w){
    const c=D.channels[w.slug],aliases=wikiAliases(w).filter(a=>wikiKey(a)!==wikiKey(w.name)&&wikiKey(a)!==wikiKey(w.ign)), tabs=[
      'Overview',...(w.biography&&w.biography!==w.description||historyRows(w).length?['History']:[]),
      ...(groupRelations(w,findWiki).length?['Relationships']:[]),...(items[w.slug]||equipmentRows(w).length||w.trimSets?.length?['Equipment']:[]),
      ...(profileEpisodes(w,D.channels,episodeById).length?['Episodes']:[]),...(galleryRows(w).length?['Gallery']:[]),
      ...(w.archiveResearchCount?['Research']:[]),...(D.leaks.some(l=>l.creator===w.name||l.topic===w.name)?['Leaks']:[]),...(w.source?['Sources']:[])];
    if(profileTab==='Appearances')profileTab='Episodes';if(!tabs.includes(profileTab))profileTab='Overview';
    const role=protagonist(w)?'Protagonist':w.role||w.roster?.group||w.kind;
    const cover=entityEpisode(w);
    return page('<article class="profile-page" data-kind="'+e(w.kind)+'" style="--wiki-tone:'+e(wikiColor(w))+';'+theme(c)+'"><div class="profile-top"><a class="backlink" href="/wiki">'+icon('back')+' Wiki</a>'+(w.kind==='Character'&&w.status?reveal():'')+'</div>'+
      '<div class="profile-hero profile-banner entity-banner"><div class="profile-identity">'+(w.kind==='Character'?'<div class="portrait">'+wikiPortrait(w,{hero:true})+'</div>':'')+'<div class="profile-name"><span class="entity-kind">'+e(w.kind)+'</span><h1>'+e(w.name)+'</h1>'+
      (w.ign&&w.ign!==w.name?'<span class="profile-ign">'+e(w.ign)+'</span>':'')+(aliases.length?'<span class="profile-alias">'+e(aliases.join(' · '))+'</span>':'')+
      '<div class="profile-meta">'+statusMark(w)+'<span>'+e(role)+'</span></div>'+(w.condition?'<span class="condition">'+e(w.condition)+'</span>':'')+(accountBody(w,prefs.showAccountHeads!==false)?'<details class="skin-preview"><summary>Full skin '+icon('down')+'</summary><img loading="lazy" referrerpolicy="no-referrer" src="'+e(accountBody(w))+'" alt="Current Minecraft account skin"><p class="small muted">Current account appearance, not verified historical skin.</p></details>':'')+(w.kind==='Character'&&w.imageReference&&!approvedMedia(w.portrait)?'<div class="profile-art-reference">'+profileSource(w.imageReference.url,'View character artwork')+'</div>':'')+
      '</div>'+(cover?'<a class="entity-cover" href="/episodes/'+e(cover.id)+'">'+videoThumb(cover,true)+'<span>Featured episode</span><strong>'+e(titleOf(cover))+'</strong>'+viewLabel(cover)+'</a>':'')+'</div></div>'+
      '<div class="profile-info"><div class="profile-tab-sticky"><div class="profile-tabs" role="group" aria-label="Profile sections">'+tabs.map(t=>'<button data-profile-tab="'+e(t)+'" aria-pressed="'+(profileTab===t)+'">'+e(t==='History'?profileSectionName(w):t)+'</button>').join('')+'</div></div><div id="profile-panel" aria-live="polite"></div></div></article>');
  }
  function relationCards(w){
    return '<div class="relations-list">'+groupRelations(w,findWiki).map(g=>{
      const target=findWiki(g.targetId||g.name),url=target?'/wiki/'+target.slug:'https://unstable-universe-mc.fandom.com/wiki/Special:Search?query='+encodeURIComponent(g.name);
      const [first,...older]=orderedRelationshipRecords(g.records),label=relationshipLabel(first);
      const tone=/^(former|later)\b|rival|deceased/i.test(label)?'neutral':/enemy/i.test(label)?'enemy':first.type;
      const links=r=>(episodeById.has(r.episodeId)?episodeLink(episodeById.get(r.episodeId)):'')+(r.sources||[]).map(x=>profileSource(x)).join('');
      return '<article class="relation-card"><a class="relationship" href="'+e(url)+'"'+(target?'':' target="_blank" rel="noopener noreferrer"')+'>'+wikiPortrait(target,{person:true})+'<span class="grow relation-person"><strong>'+e(g.name)+'</strong><span class="relation-caption '+e(tone)+'">'+e(label)+'</span></span>'+icon(target?'arrow':'up')+'</a>'+
        ((older.length||first.episodeId||first.sources?.length)?'<details class="relation-history" data-relation-key="'+e(g.targetId||wikiKey(g.name))+'"><summary>'+ (older.length?'Relationship history':'Evidence')+' '+icon('down')+'</summary><div>'+links(first)+older.map(r=>'<p>'+e(relationshipLabel(r))+' '+links(r)+'</p>').join('')+'</div></details>':'')+'</article>';
    }).join('')+'</div>'+citeFact(w,'relationships');
  }
  function affiliationList(rows){
    return rows.map(r=>{const target=findWiki(r.targetId||r.name),url=target?'/wiki/'+target.slug:'https://unstable-universe-mc.fandom.com/wiki/Special:Search?query='+encodeURIComponent(r.name);return '<div><a class="relationship" href="'+e(url)+'"'+(target?'':' target="_blank" rel="noopener noreferrer"')+'>'+wikiPortrait(target)+'<span class="grow"><strong>'+e(r.name)+'</strong>'+(r.detail?'<span class="relation-detail">'+e(r.detail)+'</span>':'')+'</span>'+icon(target?'arrow':'up')+'</a>'+profileSource(r.source)+'</div>';}).join('');
  }
  const profileEpisodeFact=v=>'<a class="profile-episode-fact" href="/episodes/'+e(v.id)+'">'+videoThumb(v)+'<span class="profile-episode-text"><strong>'+e(titleOf(v))+'</strong><span class="meta">'+e(D.channels[v.uploader]?.name||'Episode')+' · '+date(v.date)+' '+viewLabel(v)+'</span></span>'+icon('arrow')+'</a>';
  function overview(w){
    const c=D.channels[w.slug],aff=refs(w),former=aff.filter(r=>r.state==='former'),other=aff.filter(r=>r.state!=='former'),debut=episodeById.get(w.debutEpisodeId),latest=episodeById.get(w.latestAppearanceId),special=episodeById.get(w.latestSpecialAppearance?.id);
    const aliases=wikiAliases(w).filter(x=>wikiKey(x)!==wikiKey(w.name)&&wikiKey(x)!==wikiKey(w.ign));const facts=[aliases.length?['Aliases',e(aliases.join(' · ')),'identity']:null,w.pronouns?['Pronouns',e(w.pronouns),'identity']:null,w.portrayedBy?['Portrayed by',e(w.portrayedBy),'portrayal']:null,w.debut?['First appearance',debut?profileEpisodeFact(debut):e(w.debut),'debut']:null,latest&&latest.id!==debut?.id?['Latest documented appearance',profileEpisodeFact(latest)+(special?.id===latest.id?' · '+e(w.latestSpecialAppearance.label):''),'latestAppearance']:null,special&&special.id!==latest?.id?['Special appearance',profileEpisodeFact(special)+' · '+e(w.latestSpecialAppearance.label),'latestAppearance']:null,w.knownFor?.length?['Known for',e([...new Set(w.knownFor.filter(n=>!aff.some(r=>wikiKey(r.name)===wikiKey(n))))].join(' · ')),'summary']:null].filter(x=>x&&x[1]);
    const factsHtml=facts.length?'<dl class="profile-facts">'+facts.map(([k,v,s])=>'<div><dt>'+k+'</dt><dd>'+v+' '+citeFact(w,s)+'</dd></div>').join('')+'</dl>':'';
    const related=[...new Map((w.relatedIds||[]).map(id=>findWiki(id)).filter(x=>x&&x.slug!==w.slug).map(x=>[x.slug,x])).values()],members=w.kind==='Faction'?D.wiki.filter(x=>x.kind==='Character'&&refs(x).some(r=>r.targetId===w.slug)):[];
    return (w.description?'<section class="profile-intro"><h2>Overview</h2><p>'+loreProse(w.description,w)+' '+citeFact(w,'summary')+'</p>'+(w.evidenceNote?'<details class="evidence-disclosure"><summary>Research & coverage</summary><p>'+e(w.evidenceNote)+'</p></details>':'')+'</section>':'')+factsHtml+profileNotes(w,'goals','Goals')+profileContext(w)+(w.reportedEpisodeIds?.length?section('Reported episode references','',w.reportedEpisodeIds.map(id=>episodeById.get(id)).filter(Boolean).map(videoRow).join('')+'<p class="small muted">Contributor research, not a verified appearance list. <a class="lore-inline" href="/wiki/research?kind=Location&amp;q='+encodeURIComponent(w.name)+'">Explore related research</a></p>'):'')+
    (historyRows(w).length?'<section class="profile-block wiki-story"><h2>'+ (w.kind==='Faction'?'History & operations':'Story')+'</h2>'+historyEntries(w)+'</section>':'')+(w.kind==='Character'||w.slug==='story-chronology'?linkedChapters(w):'')+
    (aff.length?'<section class="profile-block"><h2>Affiliations</h2>'+affiliationList(other)+(former.length?'<details><summary>Former or disbanded groups '+former.length+' '+icon('down')+'</summary>'+affiliationList(former)+'</details>':'')+citeFact(w,'affiliations')+'</section>':'')+
    (w.banHistory?'<section class="profile-block"><h2>Account or ban history</h2><p>'+e(w.banHistory.label)+'</p>'+profileSource(w.banHistory.source)+'</section>':'')+
    (related.length?'<details class="chapter profile-related"><summary>Related lore ('+related.length+') '+icon('down')+'</summary>'+loreGroups(related)+'</details>':'')+profileNotes(w,'trivia','Trivia')+trimDisplay(w)+rosterNotes(w)+(!w.source?'<p class="small muted">Source not yet documented. This entry is incomplete.</p>':'');
  }
  function equipment(w){
    const legacy=items[w.slug],seen=new Set();
    const cards=equipmentRows(w).map(r=>{const target=findWiki(r.targetId||r.name),name=target?.name||r.name,key=wikiKey(name);if(seen.has(key))return '';seen.add(key);
    return '<article class="equipment-card">'+(approvedMedia(r.image)?'<img loading="lazy" src="'+e(r.image.src)+'" alt="'+e(r.image.alt)+'">':'<span class="equipment-symbol">'+(legacy&&wikiKey(legacy[0])===key?sprite(w.slug):icon('shield'))+'</span>')+'<div><h3>'+(target?'<a href="/wiki/'+e(target.slug)+'">'+e(name)+'</a>':e(name))+'</h3><p class="small muted">'+e(r.type||'Item')+(r.state?' · '+e(r.state):'')+'</p>'+(r.detail?'<p>'+e(r.detail)+'</p>':'')+profileSource(r.source||target?.source)+'</div></article>';}).join('');
    return '<div class="equipment-grid">'+(legacy&&!seen.has(wikiKey(legacy[0]))?'<article class="equipment-card"><span class="equipment-symbol">'+sprite(w.slug)+'</span><div><h3>'+e(legacy[0])+'</h3><p class="small muted">'+e(legacy[1])+'</p><p>'+e(legacy[2])+'</p>'+profileSource('https://unstable-universe-mc.fandom.com/wiki/'+legacy[3])+'</div></article>':'')+cards+'</div>';
  }
  function historyEntries(w,currentEpisodeId=null) {
    const rows=historyRows(w);
    if(!rows.length)return '';
    return '<ol class="lore-history">'+rows.map((r,i)=>{
      const formatPeriod=x=>x?[x.season,x.arc,x.date].filter(Boolean).join(' · '):'';
      const period=formatPeriod(r), showPeriod=period&&period!==formatPeriod(rows[i-1]);
      const links=(r.relatedIds||[]).map(findWiki).filter(Boolean);
      const eps=[...new Set([r.episodeId,...(r.episodeIds||[])])].filter(id=>id!==currentEpisodeId).map(id=>episodeById.get(id)).filter(Boolean);
      const timestamp=Number.isFinite(r.timestampStart)?new Date(r.timestampStart*1000).toISOString().slice(11,19):'';
      const title=r.title||'Story event';
      return '<li>'+(showPeriod?'<div class="history-date">'+e(period)+'</div>':'')+(currentEpisodeId?'<details class="episode-chapter"'+(i===0?' open':'')+'>'+chapterSummary(title,timestamp)+'<div class="chapter-body">':'<h3>'+e(title)+'</h3>')+
        (timestamp?profileSource(r.source,currentEpisodeId?'Watch from '+timestamp:timestamp):'')+(r.summary?'<p>'+loreProse(r.summary,w,r.relatedIds||[])+'</p>':'')+
        (eps.length?'<ul class="history-links history-episodes" aria-label="Episode perspectives">'+eps.map(v=>'<li>'+episodeLink(v)+'</li>').join('')+'</ul>':'')+
        (links.length?'<ul class="history-links" aria-label="Related entries">'+links.map(w=>'<li><a href="/wiki/'+e(w.slug)+'">'+(w.kind==='Character'?wikiPortrait(w):'')+e(w.name)+'</a></li>').join('')+'</ul>':'')+
        profileSource(r.source)+(r.additionalSources?.length?r.additionalSources.map(s=>profileSource(s,'Additional evidence')).join(' '):'')+(currentEpisodeId?'</div></details>':'')+'</li>';
    }).join('')+'</ol>';
  }
  function updateProfile(animate=false){
    const w=D.wiki.find(x=>route==='/wiki/'+x.slug),panel=$('#profile-panel');if(!w||!panel)return;
    closeDropdown(false,true);
    if(profileTab==='Overview')panel.innerHTML=overview(w);
    else if(profileTab==='History')panel.innerHTML=(w.biography&&w.biography!==w.description?'<div class="profile-intro"><p>'+loreProse(w.biography,w)+'</p>'+citeFact(w,'biography')+'</div>':'')+historyEntries(w)+(w.slug==='story-chronology'?linkedChapters(w):'');
    else if(profileTab==='Relationships')panel.innerHTML=relationCards(w);
    else if(profileTab==='Research'){panel.innerHTML='<section class="archive-research"><h2>Episode research</h2><p class="muted small">Reported references, not confirmed physical appearances or present-day status.</p><div data-archive-entity="'+e(w.slug)+'" role="status">Loading research…</div></section>';loadArchivePanel(panel.querySelector('[data-archive-entity]'));}
    else if(profileTab==='Equipment')panel.innerHTML=equipment(w)+trimDisplay(w);
    else if(profileTab==='Episodes'){const own=D.channels[w.slug]?.videos?.length||0,others=profileEpisodes(w,D.channels,episodeById).length-own;panel.innerHTML='<div class="profile-episode-heading"><h2>Episodes</h2><p class="small muted">'+(own?own+' indexed uploads'+(others?' · '+others+' documented appearances in other videos':''):e(w.linkedEpisodeLabel|| (w.kind==='Character'?'Documented appearances':'Documented episodes'))+' · coverage may be incomplete')+'</p></div>'+episodeBrowser(false);}
    else if(profileTab==='Gallery')panel.innerHTML='<div class="profile-gallery">'+galleryRows(w).map(m=>'<figure><a href="'+e(m.src)+'" target="_blank" rel="noopener"><img loading="lazy" decoding="async" src="'+e(m.src)+'" alt="'+e(m.alt)+'"></a><figcaption>'+e(m.caption||m.alt)+' '+profileSource(m.source,'Credit')+'</figcaption></figure>').join('')+'</div>';
    else if(profileTab==='Sources')panel.innerHTML='<section class="profile-block"><h2>References</h2>'+profileSource(w.source,w.directoryOnly?'All Members':w.source?.startsWith('https://www.youtube.com/')?'Original episode':'Unstable Universe Wiki')+(w.evidenceNote?'<p class="small muted">'+e(w.evidenceNote)+'</p>':'')+(w.roster?'<p class="small muted">Cast directory checked '+e(date(D.memberDirectory.checkedAt))+' '+(w.directoryOnly?'':directoryLink())+' '+profileSource(w.roster.article,'Further reading')+'</p>':'')+(w.verifiedAt?'<p class="small muted">Last checked '+e(date(w.verifiedAt))+'</p>':'')+'<p class="small muted">Adapted from the community wiki under <a href="'+e(D.encyclopediaAttribution.licenseUrl)+'" target="_blank" rel="noopener noreferrer">CC BY-SA 3.0</a>. '+profileSource(w.source.startsWith('https://www.youtube.com/')?'':w.source.split('#')[0]+'?action=history','Contributor history')+'</p>'+(w.sourceAge?'<p class="small muted">'+e(w.sourceAge)+'</p>':'')+((/^https:\/\/namemc\.com\/(?:profile|skin)\/[\w.-]+$/).test(w.skinReference||'')?'<div><h3>Skin reference</h3>'+profileSource(w.skinReference,'View on NameMC')+'<p class="small muted">External reference; not a verified episode-specific skin or permission to reproduce the artwork.</p></div>':'')+(w.accountPreview?'<div><h3>Minecraft account</h3>'+profileSource(w.accountPreview.source,'Account reference')+' '+profileSource(accountHead(w),'Current account head')+'<p class="small muted">Current account appearance, not necessarily the character’s historical skin. Provided by MCHeads.</p></div>':'')+(w.imageReference?'<div><h3>Character artwork reference</h3>'+profileSource(w.imageReference.source,'Source directory')+' '+profileSource(w.imageReference.url,'View original image')+'<p class="small muted">External reference; reuse permission has not been established.</p></div>':'')+(approvedMedia(w.portrait)?profileSource(w.portrait.source,'Portrait credit'):'')+'</section>';
    else if(profileTab==='Leaks')panel.innerHTML=leakList(D.leaks.filter(l=>l.creator===w.name||l.topic===w.name));
    groupProfileSources(panel);
    updateEpisodes(true);enhanceSelects();if(animate&&!reduced.matches&&panel.animate)panel.animate([{transform:'translateY(6px)'},{transform:'translateY(0)'}],{duration:180,easing:'cubic-bezier(.22,.75,.22,1)'});
  }

  // Keep each fact reference in context while listing a repeated URL only once.
  function groupProfileSources(panel) {
    const byUrl = new Map();
    for (const link of panel.querySelectorAll('.fact-source')) {
      if (link.textContent.trim() !== 'Source') continue;
      const url = link.href;
      if (!byUrl.has(url)) byUrl.set(url, []);
      byUrl.get(url).push(link);
    }
    const duplicates = [...byUrl].filter(([,refs])=>refs.length>1);
    if (!duplicates.length) return;
    const footer = document.createElement('div');
    footer.className = 'profile-references';
    footer.innerHTML = '<h3>Sources for this section</h3><ol></ol>';
    const list = footer.querySelector('ol');
    duplicates.forEach(([url,refs],i)=>{
      const id='profile-ref-'+(i+1), li=document.createElement('li');
      const source=refs[0].cloneNode(true);
      source.textContent=new URL(url).pathname.split('/').at(-1).replace(/_/g,' ')||'Reference';
      li.id=id;
      li.tabIndex=-1;
      li.append(source);
      list.append(li);
      for(const ref of refs){
        ref.href='#'+id;
        ref.removeAttribute('target');
        ref.removeAttribute('rel');
        ref.textContent='['+(i+1)+']';
        ref.setAttribute('aria-label','Source '+(i+1));
      }
    });
    panel.append(footer);
  }

  function syncProfileTabs(bar, move=false, animate=false) {
    if (!bar) return;
    const target = bar.querySelector('[aria-pressed="true"]');
    if (move&&target&&(target.offsetLeft < bar.scrollLeft+6||target.offsetLeft+target.offsetWidth > bar.scrollLeft+bar.clientWidth-6))
      bar.scrollTo({left:Math.max(0,target.offsetLeft-(bar.clientWidth-target.offsetWidth)/2),behavior:animate&&!reduced.matches?'smooth':'instant'});
    const sticky = bar.parentElement;
    sticky.classList.toggle('scroll-start',bar.scrollLeft>2);
    sticky.classList.toggle('scroll-end',bar.scrollLeft+bar.clientWidth<bar.scrollWidth-2);
  }
  main.addEventListener('scroll',ev=>{
    if(ev.target.classList?.contains('profile-tabs'))syncProfileTabs(ev.target);
  },{capture:true,passive:true});
  main.addEventListener('click',ev=>{
    const ref=ev.target.closest('.fact-source[href^="#profile-ref-"]');
    if(!ref)return;
    const target=document.getElementById(ref.hash.slice(1));
    if(!target)return;
    ev.preventDefault();
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'});
  });
  function syncSegments(animate = true) {
    for (const bar of main.querySelectorAll('.profile-tabs,.filterbar')) {
      if (bar.classList.contains('filterbar') && !bar.querySelector('[data-filter],[data-wiki-filter]'))
        continue;
      const b = bar.querySelector('[aria-pressed="true"]');
      if (!b || !b.offsetWidth) continue;
      if(bar.matches('.profile-tabs'))syncProfileTabs(bar,true,animate);
      if (!animate) bar.classList.remove('segment-ready');
      bar.style.setProperty('--segment-x', b.offsetLeft + 'px');
      bar.style.setProperty('--segment-w', b.offsetWidth + 'px');
      bar.classList.add('has-segment');
      requestAnimationFrame(() => {
        if (bar.isConnected) bar.classList.add('segment-ready');
      });
    }
  }
  function selectProfileTab(name, scroll = false) {
    const buttons = [...main.querySelectorAll('[data-profile-tab]')],
      target = buttons.find((b) => b.dataset.profileTab === name);
    if (!target || profileTab === name) return;
    profileTab = name;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === target)));
    syncSegments();
    updateProfile(true);
    if (scroll) {
      target.focus({ preventScroll: true });
      main
        .querySelector('.profile-tab-sticky')
        ?.scrollIntoView({ block: 'start', behavior: reduced.matches ? 'instant' : 'smooth' });
    }
  }
  function search() {
    return page(
      heading('Search') +
        searchbox('global-search', new URLSearchParams(location.search).get('q') || '') +
        '<div id="search-results" aria-live="polite" style="margin-top:24px"></div>',
    );
  }
  function updateSearch() {
    const input = $('#global-search'),
      el = $('#search-results');
    if (!input || !el) return;
    const q = input.value.trim();
    if (!q) {
      el.innerHTML = section(
        'Protagonists',
        '/wiki',
        '<div class="cast">' +
          D.wiki
            .filter(protagonist)
            .map(wikiRow)
            .join('') +
          '</div>',
      );
      return;
    }
    const ls = D.leaks.filter((l) =>
        matches(l, q),
      ),
      ws = D.wiki
        .filter((w) => wikiMatches(w, q) || items[w.slug]?.[0].toLowerCase().includes(q.toLowerCase()))
        .sort(
          (a, b) => Number(norm(b.name).startsWith(norm(q))) - Number(norm(a.name).startsWith(norm(q))),
        ),
      vs = allEpisodes.filter((v) => episodeMatches(v, q)),
      ps = D.polls.filter((p) => matches(p, q)),
      es = D.events.filter((x) => matches(x, q)),
      cs = D.creators.filter((c) => c[0].toLowerCase().includes(q.toLowerCase()));
    el.innerHTML =
      ls.length + ws.length + ps.length + es.length + cs.length + vs.length
        ? (ls.length ? section('Leaks', '', leakList(ls)) : '') +
          (ws.length
            ? section('Wiki', '', '<div class="wiki-list">' + ws.map(wikiRow).join('') + '</div>')
            : '') +
          (vs.length
            ? section(
                'Episodes',
                '/episodes?q=' + encodeURIComponent(q),
                '<div class="episode-grid">' + vs.slice(0, 12).map(videoCard).join('') + '</div>',
              )
            : '') +
          (ps.length
            ? section(
                'Predictions',
                '',
                ps
                  .map(
                    (p) =>
                      `<a class="archive-row" href="/predictions/${e(p.slug)}"><span class="grow row-title">${e(p.question)}</span>${icon('arrow')}</a>`,
                  )
                  .join(''),
              )
            : '') +
          (cs.length ? section('Uploads', '', '<div class="upload-grid">'+cs.map(uploadCard).join('')+'</div>') : '') +
          (es.length ? section('Events', '', timeline(es)) : '')
        : empty('No results', 'Try a shorter search or another name.');
    el.insertAdjacentHTML('beforeend','<p class="catalog-search-link"><a class="lore-inline" href="/wiki/research?q='+encodeURIComponent(q)+'">Search the contributor research archive</a></p>');
    for (const n of el.querySelectorAll('.row-title,.episode-copy strong')) {
      const t = n.textContent,
        i = t.toLowerCase().indexOf(q.toLowerCase());
      if (i >= 0)
        n.innerHTML =
          e(t.slice(0, i)) +
          '<mark>' +
          e(t.slice(i, i + q.length)) +
          '</mark>' +
          e(t.slice(i + q.length));
    }
  }
  const topics = [...new Set([...D.wiki.map((w) => w.name), 'New uploads', 'New leaks'])];
  function settings() {
    return page(
      heading('Settings') +
        `<div class="settings"><h2>Content</h2><label class="setting"><div><strong>Hide character life status</strong><p>Only character status badges and status filtering are hidden. All story content, appearances, relationships and images remain visible, including plot spoilers.</p></div><input type="checkbox" data-pref="hideSpoilers" ${prefs.hideSpoilers ? 'checked' : ''}></label><label class="setting"><div><strong>Show Minecraft account heads</strong><p>Load current public account skins from MCHeads where a matching username is documented. These may differ from historical character skins.</p></div><input type="checkbox" data-pref="showAccountHeads" ${prefs.showAccountHeads !== false ? 'checked' : ''}></label><label class="setting"><div><strong>Show episode thumbnails</strong><p>Original YouTube previews may contain spoilers. Turn this off to use spoiler-safe artwork instead.</p></div><input type="checkbox" data-pref="showThumbnails" ${prefs.showThumbnails !== false ? 'checked' : ''}></label><section class="section"><h2>Notifications</h2><p class="muted small">Preview only. No notifications are sent or permissions requested.</p><h3 style="margin-top:22px">Follow your interests</h3><div class="filterbar">${topics.map((t) => `<button data-action="topic:${e(t)}" aria-pressed="${prefs.topics.includes(t)}">${e(t)}</button>`).join('')}</div><label class="setting"><div><strong>Spoilers in previews</strong><p>Include details in the notification preview.</p></div><input type="checkbox" data-pref="previewSpoilers" ${prefs.previewSpoilers ? 'checked' : ''}></label><div style="margin-top:20px">${action('notification', 'Preview notification', 'bell')}</div><div id="notification-preview" style="margin-top:16px" ${preview ? '' : 'hidden'}>${notification()}</div></section><section class="section"><h2>Local data</h2><p class="muted">Preferences, saved leaks and picks are stored on this device.</p><div style="margin-top:15px">${action('reset', 'Reset local preferences', 'refresh')}</div></section></div>`,
    );
  }
  function notification() {
    const topic = prefs.topics.find((t) => D.creators.some((c) => c[0] === t)) || 'Wemmbu',
      l = D.leaks.find((x) => x.creator === topic && x.access === 'public') || D.leaks[0];
    return `<a class="notification" href="${leakPath(l)}"><div class="meta">${icon('bell')} UnstableLeaks · Example notification</div><strong>${isExample(l) ? 'Example report' : 'Example notification'} · ${e(l.creator)}</strong><p>${prefs.previewSpoilers ? e(l.summary) : 'A new example discovery is available. Tap to read it.'}</p><span class="meta">Open leak ${icon('arrow')}</span></a>`;
  }
  const policies = {
    terms: [
      'Terms of Service',
      'Draft terms pending legal review.',
      'Use of the website',
      'This is an independent fan project. Do not submit private, infringing or harmful content.',
    ],
    privacy: [
      'Privacy Policy',
      'Draft pending legal review.',
      'Data on your device',
      'Saved leaks, predictions and preferences are stored locally. The site does not currently use accounts, analytics, push subscriptions or ad scripts. Fonts and illustrations load from this site. Episode thumbnails are fetched from YouTube’s image service unless disabled in Settings; requests may disclose IP address and browser information to that service. Creator profile pictures use the previously configured YouTube channel image service. Minecraft account head previews are loaded from MCHeads unless disabled in Settings. Requests may disclose IP address and browser information to that service. Hosting providers may process normal request logs.',
    ],
    cookies: [
      'Cookie Policy',
      'Draft pending legal review.',
      'Local storage',
      'The interface uses local storage for preferences. No optional tracking or advertising cookies are set by the site. A production consent system will require review.',
    ],
    copyright: [
      'Copyright and removal',
      'Draft pending legal review.',
      'Reporting content',
      'Only approved or appropriately licensed evidence should be published. No designated agent or verified copyright contact has been configured yet.',
    ],
    credits: [
      'Credits and attribution',
      'UnstableLeaks is an independent fan project.',
      'Sources',
      'The community wiki is linked for reference. Character summaries are adapted from the Unstable Universe Wiki, with source links on each profile. See the wiki for contributor history and applicable CC BY-SA licensing. Episode thumbnails are YouTube-hosted previews associated with the linked creator videos, not artwork owned by UnstableLeaks. The four protagonists’ channel avatars use their existing YouTube image URLs, with Minecraft account heads as a fallback. Current Minecraft account head previews are provided remotely by MCHeads; they are account references, not verified story-era portraits or artwork owned by UnstableLeaks. Third-party image references open their source externally. The landscape and item symbols are original illustrations, not episode footage or official Minecraft assets. Geist and Pixelify Sans are self-hosted from Fontsource under the SIL Open Font License.',
    ],
    contact: [
      'Contact',
      'A verified contact address has not been configured.',
      'Content concerns',
      'Contact and removal channels must be confirmed before public launch.',
    ],
    disclaimer: [
      'Disclaimer',
      'Independent fan project.',
      'Not official',
      'UnstableLeaks is not affiliated with Unstable SMP, Mojang or Microsoft. Predictions are speculative, and local votes are not community-wide results.',
    ],
  };
  function legalPage(key) {
    const p = policies[key];
    return page(
      heading(p[0], p[1]) +
        `<div class="legal-copy"><h2>${e(p[2])}</h2><p class="muted">${e(p[3])}</p><a href="/legal" class="text-link">All legal information ${icon('arrow')}</a></div>`,
    );
  }
  function status() {
    return page(heading('Service status','Live service monitoring is not currently available.')+button('/','Return home','home'));
  }
  function missing() {
    return page(
      heading('Page not found', 'This discovery may have moved or no longer be available.') +
        empty(
          'Nothing here',
          'You can still explore the latest leaks.',
          '/leaks',
          'Explore leaks',
          'search',
        ),
    );
  }
  function content() {
    const l = getLeak(D, route);
    if (l) return leakDetail(l);
    if (route === '/') return home();
    if (route === '/leaks') return archive();
    if (route === '/predictions' || route.startsWith('/predictions/'))
      return predictions(route.split('/')[2]);
    if (route === '/uploads' || route.startsWith('/uploads/')) return uploads(route.split('/')[2]);
    if (route === '/wiki') return wiki();
    if (route === '/wiki/research' || route.startsWith('/wiki/research/')) return researchDirectory();
    if (route.startsWith('/wiki/')) {
      const w = D.wiki.find((x) => x.slug === route.split('/')[2]);
      return w ? profile(w) : missing();
    }
    if (route === '/episodes') return page(heading('Episodes','Explore every perspective of the story.') + episodeBrowser(true));
    if (route.startsWith('/episodes/')) {
      const v = episodeById.get(route.split('/')[2]);
      return v ? episodeDetail(v) : missing();
    }
    if (route === '/search') return search();
    if (route === '/saved')
      return page(
        heading('Saved', 'On this device') +
          (saved.length
            ? saved
                .map((id) => D.leaks.find((l) => l.id === id))
                .filter(Boolean)
                .reverse()
                .map(
                  (l) =>
                    `<div class="saved-row">${leakRow(l)}<button class="icon-button" aria-label="Remove ${e(titleOf(l))}" data-action="remove:${l.id}">${icon('close')}</button></div>`,
                )
                .join('')
            : empty(
                'Nothing saved yet',
                'Save a leak and it’ll show up here.',
                '/leaks',
                'Explore leaks',
                'bookmark',
              )),
      );
    if (route === '/settings' || route === '/notifications') return settings();
    if (route === '/status') return status();
    if (route === '/discord')
      return page(
        heading('Discord') +
          (D.config.discordUrl
            ? `<a class="button primary" href="${e(D.config.discordUrl)}" target="_blank" rel="noopener noreferrer">Join Discord ${icon('up')}</a>`
            : empty(
                'Invite unavailable',
                'There’s no public invite yet.',
                '/leaks',
                'Explore public leaks',
                'lock',
              )),
      );
    if (route === '/legal')
      return page(
        heading('Legal', 'Policies and attribution.') +
          Object.keys(policies)
            .map(
              (k) =>
                `<a class="archive-row" href="/${k}"><span class="row-title grow">${e(policies[k][0])}</span>${icon('arrow')}</a>`,
            )
            .join(''),
      );
    if (Object.hasOwn(policies, route.slice(1))) return legalPage(route.slice(1));
    return missing();
  }
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(
      () => {
        if (t.contains(document.activeElement)) main.focus({ preventScroll: true });
        t.classList.remove('visible');
        t.replaceChildren();
      },
      msg === 'Removed' ? 6500 : 2600,
    );
  }
  let menuTrigger=menuButton;
  function setMenu(open, restore = true, trigger=null) {
    if(trigger)menuTrigger=trigger;
    closeDropdown(false,true);
    menuOpen = open;
    document.body.classList.toggle('menu-open', open);
    menu.inert = !open;
    main.inert = open;
    footer.inert = open;
    $('#desktop-nav').inert = open;
    $('#search-icon').inert = open;
    for(const link of $('#mobile-nav').querySelectorAll('a'))link.inert=open;
    $('#menu-backdrop').hidden = !open;
    $('#header .brand').inert = open;
    document.querySelector('.skip').inert = open;
    for(const b of [menuButton,moreButton]){b.setAttribute('aria-expanded',String(open));b.setAttribute('aria-label',open?'Close menu':b===moreButton?'More pages':'Open menu');}
    moreButton.innerHTML=icon(open?'close':'more')+'<span class="sr-only">More</span>';
    syncMobileNav();
    if (open) {
      (
        [...menu.querySelectorAll('a')].find(
          (a) => a.getClientRects().length && a.hasAttribute('aria-current'),
        ) || [...menu.querySelectorAll('a')].find((a) => a.getClientRects().length)
      )?.focus({ preventScroll: true });
    } else if (restore) (menuTrigger.getClientRects().length?menuTrigger:moreButton.getClientRects().length?moreButton:menuButton).focus({preventScroll:true});
  }
  // Single clipped backdrop: the glass cannot paint across the actual notch.
  const dock=$('#mobile-nav'),dockGlass=$('.dock-glass',dock),dockMarker=$('.dock-selection',dock);
  const dockCutout=CSS.supports('clip-path','path("M 0 0 L 10 0 L 10 10 Z")');
  let dockX=null,dockTarget=null,dockFrame=0,dockWidth=0,dockHeight=0,dockGlyph='';
  function paintDock(x){
    dockX=x;
    const w=dockWidth,h=dockHeight,r=h/2,half=27,depth=29;
    // Compress only the upper shoulder next to the pill ends, not the button or gap.
    const l=Math.min(r,Math.max(1,x-half)),q=Math.min(r,Math.max(1,w-x-half));
    const path=[
      'M',0,r,'C',0,r*.4477,l*.4477,0,l,0,'H',x-half,
      'C',x-20,0,x-23,depth,x,depth,
      'C',x+23,depth,x+20,0,x+half,0,
      'H',w-q,'C',w-q*.4477,0,w,r*.4477,w,r,
      'A',r,r,0,0,1,w-r,h,'H',r,'A',r,r,0,0,1,0,r,'Z'
    ].join(' ');
    if(dockCutout)dockGlass.style.clipPath='path("'+path+'")';
    dockMarker.style.transform='translate3d('+(x-18)+'px, '+(dockCutout?-12:r-18)+'px, 0)';
    dockMarker.dataset.center=String(x);
  }
  function syncMobileNav(instant=false){
    const index=mobilePrimary.findIndex(([p])=>p==='/'?route==='/':route===p||route.startsWith(p+'/'));
    const active=menuOpen||index<0?4:index,items=[...dock.querySelectorAll(':scope > a, :scope > button')];
    dock.style.setProperty('--nav-index',String(active));
    items.forEach((node,i)=>node.classList.toggle('dock-active',i===active));
    moreButton.classList.toggle('section-current',index<0);
    if(items.length!==5)return;
    const glyph=active===4?(menuOpen?'close':'more'):mobilePrimary[active][2];
    if(glyph!==dockGlyph){dockMarker.innerHTML=icon(glyph);dockGlyph=glyph;dockMarker.dataset.glyph=glyph;}
    const width=dock.clientWidth,height=dock.clientHeight;
    if(!width||!height){cancelAnimationFrame(dockFrame);dockFrame=0;dockX=null;dockTarget=null;return;}
    const resized=width!==dockWidth||height!==dockHeight;
    if(resized){dockWidth=width;dockHeight=height;}
    const target=items[active].offsetLeft+items[active].offsetWidth/2;
    if(!instant&&!resized&&target===dockTarget&&!reduced.matches)return;
    cancelAnimationFrame(dockFrame);dockFrame=0;dockTarget=target;
    if(instant||resized||dockX===null||reduced.matches||Math.abs(target-dockX)<.5){paintDock(target);return;}
    const from=dockX,start=performance.now();
    const tick=now=>{const t=Math.max(0,Math.min(1,(now-start)/290)),p=1-Math.pow(1-t,3);paintDock(from+(target-from)*p);if(t<1)dockFrame=requestAnimationFrame(tick);else{dockFrame=0;paintDock(target);}};
    dockFrame=requestAnimationFrame(tick);
  }
  if(typeof ResizeObserver==='function')new ResizeObserver(()=>syncMobileNav(true)).observe(dock);
  reduced.addEventListener('change',()=>syncMobileNav(true));
  let chromeReady = false;
  function chrome() {
    const current = (path) =>
      path === '/' ? route === '/' : route === path || route.startsWith(path + '/');
    const attr = (path) => (current(path) ? ' aria-current="page"' : '');
    if (chromeReady) {
      for (const a of document.querySelectorAll('#desktop-nav a, #mobile-nav a, #menu a')) {
        if (current(a.getAttribute('href'))) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      }
      syncMobileNav();
      return;
    }
    $('#desktop-nav').innerHTML = nav
      .slice(1, 6)
      .map(([p, n]) => '<a href="' + p + '"' + attr(p) + '>' + n + '</a>')
      .join('');
    $('#mobile-nav').insertAdjacentHTML('afterbegin',mobilePrimary.map(([p,n,i])=>'<a href="'+p+'"'+attr(p)+' aria-label="'+e(n)+'" title="'+e(n)+'">'+icon(i)+'<span class="sr-only">'+n+'</span></a>').join(''));
    moreButton.innerHTML=icon('more')+'<span class="sr-only">More</span>';
    syncMobileNav();
    menu.innerHTML=[['/search','Search'],...nav].filter(([p])=>p!='/discord'||D.config.discordUrl).map(([p,n])=>{
      const primary=mobilePrimary.some(([path])=>path===p),desktop=nav.slice(1,6).some(([path])=>path===p)||p==='/search';
      return '<a href="'+p+'"'+attr(p)+' class="'+(primary?'mobile-primary-link ':'')+(desktop?'main-menu-link':'')+'">'+icon(navIcons[p])+'<span>'+n+'</span></a>';
    }).join('');
    footer.innerHTML =
      '<div class="wrap footer-inner"><div class="footer-brand"><a class="brand" href="/">unstable<span>leaks</span><small class="brand-domain">.com</small></a><p>An independent Unstable Universe fan site.</p></div><div class="footer-column"><strong>Explore</strong>' +
      nav
        .slice(1, 6)
        .map(([p, n]) => '<a href="' + p + '">' + n + '</a>')
        .join('') +
      '</div><div class="footer-column"><strong>Community</strong>' +
      (D.config.discordUrl ? '<a href="/discord">Discord</a>' : '') +
      '<a href="/settings">Settings</a><a href="/saved">Saved</a></div><div class="footer-column"><strong>Information</strong><a href="/legal">Legal</a><a href="/privacy">Privacy</a><a href="/contact">Contact</a></div></div>';
    $('#search-icon').innerHTML = icon('search');
    chromeReady = true;
  }
  const mobileLayout=matchMedia('(max-width:900px)');
  let compactHeader=false,scrollFrame=0;
  let lastHeaderProgress='';
  const header=$('#header');
  function onScroll() {
    document.body.classList.toggle('home-top', route === '/' && scrollY < 40);
    const p=mobileLayout.matches?Math.max(0,Math.min(1,(scrollY-8)/212)):0;
    const progress=p*p*(3-2*p);
    const progressValue=progress.toFixed(4);
    if(progressValue!==lastHeaderProgress){header.style.setProperty('--header-progress',progressValue);lastHeaderProgress=progressValue;}
    const compact=mobileLayout.matches&&(compactHeader?scrollY>135:scrollY>185);
    if(compact===compactHeader)return;
    compactHeader=compact;
    document.body.classList.toggle('header-compact',compact);
    // Search remains reachable from More, including when the top search is collapsed.
    const search=$('#search-icon');
    if(compact&&document.activeElement===search)$('#header .brand').focus({preventScroll:true});
    search.tabIndex=compact?-1:0;
  }
  function scheduleScroll(){if(!scrollFrame)scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;onScroll();});}
  mobileLayout.addEventListener('change',onScroll);

  // Preserve native select values, IDs and change events; enhance presentation only.
  let openSelect=null,closingPopup=null,selectSequence=0;
  function closeDropdown(restoreFocus=false,immediate=false){
    if(immediate&&closingPopup){closingPopup.remove();closingPopup=null;}
    if(!openSelect)return;
    const {trigger,popup}=openSelect;openSelect=null;
    trigger.setAttribute('aria-expanded','false');trigger.removeAttribute('aria-controls');
    if(restoreFocus&&trigger.isConnected)trigger.focus({preventScroll:true});
    popup.inert=true;popup.setAttribute('aria-hidden','true');popup.classList.remove('is-open');
    if(immediate||reduced.matches){popup.remove();return;}
    if(closingPopup)closingPopup.remove();
    closingPopup=popup;
    setTimeout(()=>{popup.remove();if(closingPopup===popup)closingPopup=null;},190);
  }
  function filterAvatar(select,option){
    if(!option)return null;
    if(!['episode-creator','creator-filter'].includes(select.id)||option.value==='All'){
      const key=({'episode-order':({new:'clock',old:'clock',popular:'eye',unpopular:'eye'})[option.value],'episode-year':'clock','episode-type':'film','leak-order':'clock','wiki-sort':'list','wiki-status':'shield','wiki-role':'people','wiki-subtype':'book','wiki-season':'clock','verification':'shield','episode-creator':'people','creator-filter':'people'})[select.id];
      if(!key)return null;const art=document.createElement('span');art.className='filter-glyph';art.innerHTML=icon(key);art.setAttribute('aria-hidden','true');return art;
    }
    const slug=select.id==='creator-filter'?D.creators.find(c=>c[0]===option.value)?.[1]:option.value;
    const src=creatorAvatar({slug},D.channels);if(!src)return null;
    const img=document.createElement('img');img.className='filter-avatar';img.src=src;img.alt='';img.width=22;img.height=22;img.referrerPolicy='no-referrer';img.addEventListener('error',()=>img.remove(),{once:true});return img;
  }
  function refreshSelect(select){
    const trigger=select.parentElement?.querySelector('.select-trigger');
    if(!trigger)return;
    const value=trigger.querySelector('.select-value');value.replaceChildren();const selected=select.selectedOptions[0],art=filterAvatar(select,selected);if(art)value.append(art);const label=document.createElement('span');label.className='select-text';label.textContent=selected?.textContent||'Choose an option';value.append(label);
    trigger.disabled=select.disabled;
  }
  function enhanceSelects(){
    for(const select of main.querySelectorAll('.browse-field select')){
      if(select.dataset.enhanced){refreshSelect(select);continue;}
      const label=select.parentElement;
      if(!label||label.tagName!=='LABEL')continue;
      const field=document.createElement('div');field.className=label.className;field.hidden=label.hidden;
      const caption=document.createElement('span');caption.className='select-caption';caption.id='select-label-'+(++selectSequence);
      caption.textContent=[...label.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join('').trim();
      const trigger=document.createElement('button');trigger.type='button';trigger.className='select-trigger';
      trigger.setAttribute('aria-haspopup','listbox');trigger.setAttribute('aria-expanded','false');
      trigger.innerHTML='<span class="select-value"></span>'+icon('down');
      trigger.querySelector('.select-value').id=caption.id+'-value';
      trigger.setAttribute('aria-labelledby',caption.id+' '+caption.id+'-value');
      label.replaceWith(field);field.append(caption,select,trigger);
      select.hidden=true;select.tabIndex=-1;select.dataset.enhanced='true';select.setAttribute('aria-hidden','true');
      refreshSelect(select);
      trigger.addEventListener('click',()=>{if(openSelect?.select===select)closeDropdown(true);else showDropdown(select,trigger);});
      trigger.addEventListener('keydown',ev=>{
        if(['ArrowDown','ArrowUp','Home','End'].includes(ev.key)){ev.preventDefault();showDropdown(select,trigger,ev.key==='Home'?0:ev.key==='End'?-1:null);}
      });
      select.addEventListener('change',()=>refreshSelect(select));
    }
  }
  function showDropdown(select,trigger,initial=null){
    if(select.disabled||!select.options.length)return;
    closeDropdown(false,true);
    const popup=document.createElement('div');popup.className='select-popup';popup.id='select-popup-'+(++selectSequence);
    popup.setAttribute('role','listbox');popup.setAttribute('aria-labelledby',trigger.getAttribute('aria-labelledby').split(' ')[0]);
    const options=[...select.options].filter(o=>!o.hidden&&!o.disabled&&!o.parentElement?.disabled);
    if(!options.length)return;
    const nodes=options.map(option=>{
      const row=document.createElement('button');row.type='button';row.tabIndex=-1;row.className='select-option';row.setAttribute('role','option');row.setAttribute('aria-selected',String(option.selected));
      const art=filterAvatar(select,option);if(art)row.append(art);const label=document.createElement('span');label.className='select-option-label';label.textContent=option.textContent;row.append(label);
      const check=document.createElement('span');check.className='select-check';check.innerHTML=icon('check');check.setAttribute('aria-hidden','true');row.append(check);
      row.addEventListener('click',()=>{
        const changed=select.value!==option.value;
        select.value=option.value;refreshSelect(select);closeDropdown(true);
        if(changed)select.dispatchEvent(new Event('change',{bubbles:true}));
      });
      return row;
    });
    popup.append(...nodes);document.body.append(popup);
    const place=menuPlacement(trigger.getBoundingClientRect(),document.documentElement.clientWidth,window.innerHeight,Math.min(popup.scrollHeight+2,336));
    Object.assign(popup.style,{left:place.left+'px',top:place.top+'px',width:place.width+'px',maxHeight:place.maxHeight+'px'});
    popup.classList.toggle('opens-up',place.up);
    openSelect={select,trigger,popup};
    trigger.setAttribute('aria-expanded','true');trigger.setAttribute('aria-controls',popup.id);
    // Force the closed frame before transitioning; no animation delays on keyboard access.
    popup.getBoundingClientRect();popup.classList.add('is-open');
    let index=initial===-1?nodes.length-1:initial===0?0:Math.max(0,options.findIndex(o=>o.selected));
    const focusAt=i=>{index=Math.max(0,Math.min(i,nodes.length-1));nodes[index].focus({preventScroll:true});nodes[index].scrollIntoView({block:'nearest'});};
    focusAt(index);
    let typed='',typedAt=0;
    popup.addEventListener('keydown',ev=>{
      if(ev.key==='Escape'){ev.preventDefault();ev.stopPropagation();closeDropdown(true);return;}
      if(ev.key==='Tab'){closeDropdown(true,true);return;}
      const current=nodes.indexOf(document.activeElement);if(current>=0)index=current;
      if(['ArrowDown','ArrowUp','Home','End'].includes(ev.key)){
        ev.preventDefault();focusAt(ev.key==='Home'?0:ev.key==='End'?nodes.length-1:index+(ev.key==='ArrowDown'?1:-1));return;
      }
      if(ev.key.length===1&&ev.key!==' '&&!ev.ctrlKey&&!ev.metaKey&&!ev.altKey){
        typed=Date.now()-typedAt>650?ev.key:typed+ev.key;typedAt=Date.now();
        const match=options.findIndex(o=>o.textContent.trim().toLowerCase().startsWith(typed.toLowerCase()));
        if(match>=0){ev.preventDefault();focusAt(match);}
      }
    });
  }
  document.addEventListener('pointerdown',ev=>{if(openSelect&&!openSelect.popup.contains(ev.target)&&!openSelect.trigger.contains(ev.target))closeDropdown(false);},true);
  document.addEventListener('focusin',ev=>{if(openSelect&&!openSelect.popup.contains(ev.target)&&!openSelect.trigger.contains(ev.target))closeDropdown(false);});
  window.addEventListener('resize',()=>closeDropdown(false,true),{passive:true});
  window.addEventListener('scroll',ev=>{if(openSelect&&!openSelect.popup.contains(ev.target))closeDropdown(false,true);},{capture:true,passive:true});

  function render({ animate = false, focus = false } = {}) {
    closeDropdown(false,true);
    stopHero();
    main.innerHTML = content();
    if(route==='/')mountHero();
    chrome();
    onScroll();
    updateArchive();
    updateWiki();
    updateSearch();
    updateProfile();
    const dossier=main.querySelector('[data-research-disclosure][open] [data-archive-episode]');if(dossier)loadArchivePanel(dossier);
    const catalogPanel=main.querySelector('[data-catalog-panel]');if(catalogPanel)loadResearchDirectory(catalogPanel);
    if (!$('#profile-panel')) updateEpisodes(true);
    syncSegments(false);
    enhanceSelects();
    // Animate the new content together, not just its heading; keep sticky chrome outside it.
    if(animate&&!reduced.matches&&main.firstElementChild?.animate){
      const content=main.firstElementChild;
      content.animate([{opacity:.6,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:240,easing:'cubic-bezier(.2,.75,.25,1)'});
    }
    const title = main.querySelector('h1')?.textContent || 'UnstableLeaks';
    document.title = route === '/' ? 'unstableleaks.com' : title + ' | unstableleaks.com';
    if (focus) main.focus({ preventScroll: true });
  }

  let sequence = history.state?.seq || 0, undo, navigationStarted = false;
  const viewStates = new Map();
  function snapshot() {
    return {
      filter,
      creator,
      wikiFilter,
      profileTab,
      episodeLimit,wikiLimit,predictionFilter,
      revealed,
      y: scrollY,
      focus: document.activeElement?.closest('a')?.getAttribute('href'),
      profileScroll: $('#profile-panel') ? $('.profile-tabs')?.scrollLeft : undefined,
      expandedRelations: [...main.querySelectorAll('.relation-history[open]')].map(n=>n.dataset.relationKey),
      expandedUploads: [...main.querySelectorAll('.upload-details[open]')].map(n=>n.dataset.uploadKey),
      fields: Object.fromEntries(
        [...main.querySelectorAll('input[id],select[id]')].map((n) => [n.id, n.value]),
      ),
    };
  }
  function restore(s) {
    if (!s) return;
    for (const n of main.querySelectorAll('input[id],select[id]'))
      if (n.id in s.fields) n.value = s.fields[n.id];
    enhanceSelects();
    episodeLimit = s.episodeLimit;wikiLimit=s.wikiLimit||24;
    updateWiki();
    updateArchive();
    updateEpisodes(false, true);
    updateSearch();
    syncSegments(false);
    if(Number.isFinite(s.profileScroll)&&$('.profile-tabs')) {
      $('.profile-tabs').scrollLeft=s.profileScroll;
      syncProfileTabs($('.profile-tabs'));
    }
    for(const details of main.querySelectorAll('.relation-history'))
      details.open=s.expandedRelations?.includes(details.dataset.relationKey)||false;
    for(const details of main.querySelectorAll('.upload-details'))details.open=s.expandedUploads?.includes(details.dataset.uploadKey)||false;
    const link = [...main.querySelectorAll('a')].find((a) => a.getAttribute('href') === s.focus);
    link?.focus({ preventScroll: true });
    window.scrollTo({ top: s.y, behavior: 'instant' });
  }
  function navigate(url, { historyMode = 'push', fromHistory = false } = {}) {
    const target = new URL(url, location.origin),
      next = target.pathname.replace(/\/+$/, '') || '/';
    const l = getLeak(D, next),
      path = next === '/timeline' || next === '/play' ? '/' : l ? leakPath(l) : next;
    if (navigationStarted) {
      viewStates.delete(sequence);
      viewStates.set(sequence, snapshot());
      if (viewStates.size > 40) viewStates.delete(viewStates.keys().next().value);
    }
    const s = fromHistory ? viewStates.get(history.state?.seq) || history.state?.saved : null;
    const back = fromHistory && (history.state?.seq || 0) < sequence;
    if (dialog.open) dialog.close();
    if (historyMode === 'push') {
      history.replaceState({ seq: sequence, saved: snapshot() }, '');
      for (const key of viewStates.keys()) if (key > sequence) viewStates.delete(key);
      history.pushState({ seq: ++sequence }, '', path + target.search + target.hash);
    } else {
      sequence = history.state?.seq || 0;
      if (historyMode === 'replace' || path !== next)
        history.replaceState({ ...history.state, seq: sequence }, '', path + target.search + target.hash);
    }
    setMenu(false, false);
    document.documentElement.classList.toggle('back', back);
    route = path;
    filter = s?.filter || 'All';
    creator = s?.creator || target.searchParams.get('creator') || 'All';
    if (!D.creators.some(c => c[0] === creator)) creator = 'All';
    wikiFilter = s?.wikiFilter || 'All';wikiLimit=s?.wikiLimit||24;predictionFilter=s?.predictionFilter||'All';
    revealed = s?.revealed || false;
    profileTab = s?.profileTab || (path==='/wiki/story-chronology'?'History':'Overview');
    episodeLimit = 12;
    preview = false;
    render({ focus: historyMode !== 'replace', animate: historyMode !== 'replace' });
    navigationStarted = true;
    if (s) restore(s);
    else if (target.hash) {
      let id = target.hash.slice(1);
      try { id = decodeURIComponent(id); } catch {}
      document.getElementById(id)?.scrollIntoView();
    } else window.scrollTo({ top: 0, behavior: 'instant' });
    onScroll();
    if (route === '/search' && !s && historyMode !== 'replace' && matchMedia('(pointer: fine)').matches)
      $('#global-search')?.focus({ preventScroll: true });
  }

  function rerender() {
    const y = scrollY;
    render();
    window.scrollTo({ top: y, behavior: 'instant' });
  }
  function modal(title, body) {
    dialog.innerHTML = `<div class="dialog-head"><h2>${e(title)}</h2><button class="icon-button" data-action="close-dialog" aria-label="Close">${icon('close')}</button></div>${body}`;
    if (!dialog.open) dialog.showModal();
  }
  async function share(id) {
    const url = location.origin + '/l/' + id;
    if (navigator.share) {
      try {
        await navigator.share({ title: titleOf(D.leaks.find((l) => l.id === id)), url });
        return;
      } catch (err) {
        if (err.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      toast('Link copied');
    } catch {
      modal(
        'Share leak',
        `<label class="searchbox"><input readonly value="${e(url)}" aria-label="Share link" onclick="this.select()"></label><p class="muted small" style="margin-top:12px">Select and copy this link.</p>`,
      );
    }
  }
  document.addEventListener('click', (ev) => {
    const a = ev.target.closest('a[href]');
    if (
      a &&
      !ev.defaultPrevented &&
      ev.button === 0 &&
      !ev.ctrlKey &&
      !ev.metaKey &&
      !ev.shiftKey &&
      !ev.altKey &&
      !a.target &&
      !a.hasAttribute('download')
    ) {
      const url = new URL(a.href);
      if (
        url.origin === location.origin &&
        a.getAttribute('href').startsWith('/') &&
        !a.getAttribute('href').startsWith('//')
      ) {
        ev.preventDefault();
        if(a.closest('#mobile-nav')&&url.pathname===route&&!url.search&&!url.hash){window.scrollTo({top:0,behavior:reduced.matches?'instant':'smooth'});return;}
        navigate(url);
      }
    }
    const b = ev.target.closest('button');
    if (!b) return;
    if (b === menuButton || b === moreButton) {
      setMenu(!menuOpen,true,b);
      return;
    }
    if (b.id === 'menu-backdrop') {
      setMenu(false);
      return;
    }
    if (b.hasAttribute('data-more-episodes')) {
      episodeLimit += 12;
      updateEpisodes();
      return;
    }
    if (b.dataset.filter) {
      filter = b.dataset.filter;
      main
        .querySelectorAll('[data-filter]')
        .forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.filter === filter)));
      updateArchive();
      syncSegments();
      return;
    }
    if (b.hasAttribute('data-more-wiki')) {wikiLimit+=24;updateWiki();return;}
    if (b.dataset.wikiFilter) {
      wikiLimit=24;
      wikiFilter = b.dataset.wikiFilter;
      main
        .querySelectorAll('[data-wiki-filter]')
        .forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.wikiFilter === wikiFilter)));
      updateWiki();
      syncSegments();
      if(b.classList.contains('wiki-category-link'))$('.wiki-searchbar')?.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});
      return;
    }
    if (b.dataset.profileTab) {
      selectProfileTab(b.dataset.profileTab);
      return;
    }
    if (b.dataset.openTab) {
      selectProfileTab(b.dataset.openTab, true);
      return;
    }
    if(b.dataset.predictionFilter){predictionFilter=b.dataset.predictionFilter;for(const n of main.querySelectorAll('[data-prediction-filter]'))n.setAttribute('aria-pressed',String(n.dataset.predictionFilter===predictionFilter));$('#prediction-results').innerHTML=predictionResults();syncSegments();return;}
    if (b.dataset.vote) {
      const slug = b.dataset.pollId;
      if (votes[slug] === b.dataset.vote) delete votes[slug];
      else votes[slug] = b.dataset.vote;
      const persisted = write('votes', votes),
        poll = b.closest('.poll');
      poll.querySelectorAll('[data-vote]').forEach((opt) => {
        const selected = votes[slug] === opt.dataset.vote;
        opt.setAttribute('aria-pressed', String(selected));
        opt.querySelector('.vote-indicator').innerHTML = selected ? icon('check') : '';
      });
      poll.querySelector('[data-vote-message]').textContent = votes[slug]
        ? 'Your pick: ' + votes[slug]
        : 'What’s your pick?';
      const count=D.polls.filter(p=>!!votes[p.slug]).length;if($('[data-pick-count]'))$('[data-pick-count]').textContent=count+' of '+D.polls.length;const progress=$('.prediction-progress progress');if(progress)progress.value=count;
      if(predictionFilter!=='All'&&route==='/predictions'){$('#prediction-results').innerHTML=predictionResults();$('.filterbar [data-prediction-filter][aria-pressed=true]')?.focus({preventScroll:true});}
      if (!persisted) toast('Prediction changed for this visit');
      return;
    }
    const act = b.dataset.action;
    if (!act) return;
    const [type, ...rest] = act.split(':'),
      arg = rest.join(':');
    if(type==='wiki-reset'){wikiFilter='All';wikiLimit=24;for(const n of main.querySelectorAll('[data-wiki-filter]'))n.setAttribute('aria-pressed',String(n.dataset.wikiFilter==='All'));for(const id of ['wiki-role','wiki-season','wiki-status','wiki-sort','wiki-subtype']){const n=$('#'+id);if(n){n.selectedIndex=0;refreshSelect(n);}}$('#wiki-search').value='';updateWiki();syncSegments();return;}
    if (type === 'compact') {
      compact = !compact;
      write('compact', compact);
      b.textContent = compact ? 'Grid view' : 'List view';
      updateWiki();
      return;
    }
    if (type === 'reveal') {
      const s = snapshot();
      revealed = !revealed;
      if (!revealed) {
        s.fields['wiki-status'] = 'All';
      }
      render();
      restore(s);
      main.querySelector('[data-action="reveal"]')?.focus({ preventScroll: true });
      return;
    }
    if (type === 'remove' || type === 'undo') {
      if (type === 'remove') {
        undo = Number(arg);
        saved = saved.filter((id) => id !== Number(arg));
      } else if (undo) {
        saved = [...new Set([...saved, undo])];
        undo = null;
      }
      const ok = write('saved', saved);
      rerender();
      toast(ok ? (type === 'remove' ? 'Removed' : 'Restored') : 'Changed for this visit');
      if (type === 'remove') {
        $('#toast').insertAdjacentHTML('beforeend', action('undo', 'Undo'));
        $('#toast button').focus({ preventScroll: true });
      }
      return;
    }
    if (type === 'save') {
      const id = Number(arg),
        was = saved.includes(id);
      saved = was ? saved.filter((x) => x !== id) : [...saved, id];
      const ok = write('saved', saved);
      b.setAttribute('aria-pressed', String(!was));
      b.innerHTML = icon('bookmark') + (was ? 'Save' : 'Saved');
      toast(ok ? (was ? 'Removed from saved' : 'Leak saved') : 'Changed for this visit');
    } else if (type === 'share') {
      share(Number(arg));
    } else if (type === 'topic' || type === 'follow') {
      const was = prefs.topics.includes(arg);
      prefs.topics = was ? prefs.topics.filter((x) => x !== arg) : [...prefs.topics, arg];
      const ok = write('prefs', prefs);
      b.setAttribute('aria-pressed', String(!was));
      if (type === 'follow') {
        b.innerHTML = icon(was ? 'bell' : 'check') + (was ? 'Follow' : 'Following');
        if (!reduced.matches && b.animate)
          b.animate([{ transform: 'scale(.96)' }, { transform: 'scale(1)' }], {
            duration: 220,
            easing: 'cubic-bezier(.2,.75,.25,1)',
          });
      }
      if ($('#notification-preview')) $('#notification-preview').innerHTML = notification();
      toast(ok ? (was ? 'Unfollowed' : 'Following ' + arg) : 'Changed for this visit');
    } else if (type === 'notification') {
      preview = true;
      const box = $('#notification-preview');
      box.hidden = false;
      box.innerHTML = notification();
    } else if (type === 'close-dialog') {
      dialog.close();
    } else if (type === 'reset') {
      modal(
        'Reset local data',
        '<p class="muted">This clears saved leaks, predictions and preferences on this device.</p><div class="row" style="margin-top:18px">' +
          action('confirm-reset', 'Reset data', 'refresh') +
          action('close-dialog', 'Cancel') +
          '</div>',
      );
    } else if (type === 'confirm-reset') {
      saved = [];
      votes = {};
      prefs = { ...defaults, topics: [] };
      compact = false;
      undo = null;
      const ok = [
        write('saved', saved),
        write('votes', votes),
        write('compact', false),
        write('prefs', prefs),
      ].every(Boolean);
      dialog.close();
      preview = false;
      rerender();
      toast(ok ? 'Local data reset' : 'Could not clear all saved data');
    }
  });
  let searchFrame;
  document.addEventListener('input', (ev) => {
    const id = ev.target.id;
    if (id === 'leak-search') updateArchive();
    if (id === 'wiki-search') {wikiLimit=24;updateWiki();}
    if (id === 'episode-search') {
      updateEpisodes(true);
      if (route === '/episodes') {
        const q = ev.target.value.trim(), u = new URL(location.href);
        if (q) u.searchParams.set('q', q); else u.searchParams.delete('q');
        history.replaceState(history.state, '', u.pathname + u.search + u.hash);
      }
    }
    if (id === 'global-search') {
      cancelAnimationFrame(searchFrame);
      searchFrame = requestAnimationFrame(updateSearch);
      const q = ev.target.value.trim();
      history.replaceState(history.state, '', route + (q ? '?q=' + encodeURIComponent(q) : ''));
    }
  });
  document.addEventListener('change', (ev) => {
    const el = ev.target;
    if (['verification', 'leak-order'].includes(el.id)) updateArchive();
    if (['wiki-status','wiki-role','wiki-season','wiki-sort','wiki-subtype'].includes(el.id)) {wikiLimit=24;updateWiki();}
    if (el.id === 'episode-year' || el.id === 'episode-creator' || el.id === 'episode-order' || el.id === 'episode-type')
      updateEpisodes(true);
    if (el.id === 'creator-filter') {
      creator = el.value;
      updateArchive();
    }
    if (el.dataset.pref) {
      prefs[el.dataset.pref] = el.type === 'checkbox' ? el.checked : el.value;
      if (!write('prefs', prefs)) toast('Changed for this visit');
      if ($('#notification-preview')) $('#notification-preview').innerHTML = notification();
    }
  });
  document.addEventListener('keydown', (ev) => {
    if(ev.target.matches?.('[data-profile-tab]')&&['ArrowLeft','ArrowRight','Home','End'].includes(ev.key)){
      const buttons=[...main.querySelectorAll('[data-profile-tab]')],i=buttons.indexOf(ev.target);
      const j=ev.key==='Home'?0:ev.key==='End'?buttons.length-1:(i+buttons.length+(ev.key==='ArrowLeft'?-1:1))%buttons.length;
      ev.preventDefault();
      selectProfileTab(buttons[j].dataset.profileTab);
      buttons[j].focus({preventScroll:true});
      return;
    }
    if (route === '/search' && ['ArrowUp', 'ArrowDown'].includes(ev.key) && !menuOpen) {
      if (document.activeElement.id === 'global-search') {
        cancelAnimationFrame(searchFrame);
        updateSearch();
      }
      const links = Array.from(main.querySelectorAll('#global-search,#search-results a'));
      const i = links.indexOf(document.activeElement);
      if (i !== -1) {
        ev.preventDefault();
        links[Math.max(0, Math.min(i + (ev.key === 'ArrowDown' ? 1 : -1), links.length - 1))]?.focus();
      }
    }
    if (ev.key === 'Escape' && menuOpen) {
      setMenu(false);
      return;
    }
    if (ev.key === 'Tab' && menuOpen) {
      const elements = [
        menuTrigger,
        ...[...menu.querySelectorAll('a')].filter((a) => a.getClientRects().length),
      ];
      const i=elements.indexOf(document.activeElement);
      ev.preventDefault();
      elements[i<0?(ev.shiftKey?elements.length-1:0):(i+(ev.shiftKey?-1:1)+elements.length)%elements.length]?.focus({preventScroll:true});
    }
  });
  let resizeFrame;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {if(menuOpen&&!menuTrigger.getClientRects().length)setMenu(false,false);syncMobileNav(true);syncSegments(false);});
  }, { passive: true });
  history.scrollRestoration = 'manual';
  window.addEventListener('scroll', scheduleScroll, { passive: true });
  window.addEventListener('popstate', () =>
    navigate(location.href, { historyMode: 'none', fromHistory: true }),
  );
  const connection = () => {
    $('#offline').hidden = navigator.onLine;
  };
  window.addEventListener('online', connection);
  window.addEventListener('offline', connection);
  connection();
  function nextThumbnail(img) {
    const qualities = ['maxresdefault', 'sddefault', 'hqdefault'];
    const next = Number(img.dataset.quality) + 1;
    if (next >= qualities.length) {
      img.hidden = true;
      img.classList.remove('ready');
      return;
    }
    img.dataset.quality = String(next);
    img.src = 'https://i.ytimg.com/vi/' + img.dataset.videoId + '/' + qualities[next] + '.jpg';
  }
  document.addEventListener(
    'load',
    (ev) => {
      if (ev.target instanceof HTMLImageElement) {
        const img = ev.target;
        if (img.dataset.videoId && img.naturalWidth < 320) { nextThumbnail(img); return; }
        img.classList.add('ready');
      }
    },
    true,
  );
  document.addEventListener(
    'error',
    (ev) => {
      if (ev.target instanceof HTMLImageElement) {
        if (ev.target.dataset.videoId) { nextThumbnail(ev.target); return; }
        const fallback=ev.target.dataset.headFallback;
        if(fallback){delete ev.target.dataset.headFallback;ev.target.classList.remove('creator-pfp','ready');ev.target.classList.add('account-head');ev.target.closest('.wiki-avatar')?.setAttribute('title','Current Minecraft account skin; may differ from the story');if(ev.target.alt)ev.target.alt=ev.target.alt.replace('YouTube channel avatar','current account skin');ev.target.src=fallback;return;}
        ev.target.hidden = true;
        ev.target.classList.remove('ready');
      }
    },
    true,
  );
  navigate(location.href, { historyMode: 'replace' });
  loadViews();
  if (
    'serviceWorker' in navigator &&
    (location.protocol === 'https:' || location.hostname === '127.0.0.1')
  )
    navigator.serviceWorker.register('/sw.js').catch(() => {});
}
boot(data, icons, leakPath, getLeak, matches, percentages, uploadEstimate);

// Only approved, public evidence belongs in the static dataset.
function mountViewer(dialog, main, e, icon, reduced) {
  let index = 0,
    scale = 1,
    x = 0,
    y = 0,
    start,
    origin,
    photo,
    closing = false;
  const points = new Map();
  const buttons = () => Array.from(main.querySelectorAll('[data-photo]'));
  function transform() {
    const bound = (a) => (a * (scale - 1)) / 2;
    x = Math.max(-bound(photo.width), Math.min(bound(photo.width), x));
    y = Math.max(-bound(photo.height), Math.min(bound(photo.height), y));
    photo.style.transform = `translate(${x}px,${y}px) scale(${scale})`;
  }
  function zoom(s) {
    scale = Math.max(1, Math.min(5, s));
    transform();
  }
  function motion(reverse) {
    if (reduced.matches || !photo?.animate) return;
    const a = origin.getBoundingClientRect(),
      b = photo.getBoundingClientRect();
    if (!b.width) return;
    return photo.animate(
      [
        {
          transform: `translate(${a.left + a.width / 2 - innerWidth / 2}px,${a.top + a.height / 2 - innerHeight / 2}px) scale(${a.width / b.width})`,
        },
        { transform: 'none' },
      ],
      { direction: reverse ? 'reverse' : 'normal', duration: 290, easing: 'cubic-bezier(.22,.75,.22,1)' },
    );
  }
  function show(i, first = false) {
    const list = buttons();
    index = (i + list.length) % list.length;
    const img = list[index].querySelector('img');
    if (first) {
      origin = list[index];
      dialog.className = 'viewer';
      dialog.setAttribute('aria-label', 'Evidence');
      const control = (a, label, k) =>
        `<button class="icon-button" aria-label="${label}" data-view="${a}">${icon(k)}</button>`;
      dialog.innerHTML = `<img><div class="row">${list.length > 1 ? control('prev', 'Previous', 'back') + control('next', 'Next', 'arrow') : ''}${control('zoom', 'Toggle zoom', 'search')}${control('close', 'Close', 'close')}</div><p role="status"></p>`;
      photo = dialog.querySelector('img');
      dialog.showModal();
    }
    photo.src = img.src;
    photo.alt = img.alt;
    zoom(1);
    dialog.querySelector('p').textContent = index + 1 + ' / ' + list.length + ' · ' + img.alt;
    if (first) motion(false);
  }
  async function close() {
    if (closing) return;
    closing = true;
    zoom(1);
    await motion(true)?.finished.catch(() => {});
    if (dialog.matches('.viewer')) dialog.close();
    closing = false;
  }
  main.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-photo]');
    if (!b) return;
    const img = b.querySelector('img');
    if (img.hidden) {
      img.hidden = false;
      img.src = img.src;
      b.querySelector('span').hidden = true;
      return;
    }
    if (img.naturalWidth) show(buttons().indexOf(b), true);
  });
  main.addEventListener(
    'error',
    (ev) => {
      const b = ev.target.closest('[data-photo]');
      if (b) b.querySelector('span').hidden = false;
    },
    true,
  );
  dialog.addEventListener('close', () => {
    points.clear();
    photo = null;
    dialog.className = '';
    dialog.setAttribute('aria-label', 'Details');
  });
  dialog.addEventListener('cancel', (ev) => {
    if (photo) {
      ev.preventDefault();
      close();
    }
  });
  dialog.addEventListener('keydown', (ev) => {
    if (photo && scale === 1 && ['ArrowLeft', 'ArrowRight'].includes(ev.key))
      show(index + (ev.key === 'ArrowLeft' ? -1 : 1));
  });
  dialog.addEventListener('click', (ev) => {
    if (!photo) return;
    const k = ev.target.closest('button')?.dataset.view;
    if (k === 'zoom') zoom(scale === 1 ? 2 : 1);
    if (k === 'prev' || k === 'next') show(index + (k === 'prev' ? -1 : 1));
    if (k === 'close' || ev.target === dialog) close();
  });
  const distance = () => {
    const [a, b] = points.values();
    return Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1;
  };
  dialog.addEventListener('pointerdown', (ev) => {
    if (ev.target !== photo) return;
    photo.setPointerCapture(ev.pointerId);
    points.set(ev.pointerId, ev);
    start = { x: ev.clientX, y: ev.clientY, px: x, py: y, scale, d: points.size === 2 ? distance() : 0 };
  });
  dialog.addEventListener('pointermove', (ev) => {
    if (!points.has(ev.pointerId) || !photo) return;
    points.set(ev.pointerId, ev);
    if (points.size === 2 && start.d) zoom((start.scale * distance()) / start.d);
    else if (scale > 1 && !start.d) {
      x = start.px + ev.clientX - start.x;
      y = start.py + ev.clientY - start.y;
      transform();
    }
  });
  dialog.addEventListener('pointercancel', () => points.clear());
  dialog.addEventListener('pointerup', (ev) => {
    if (!points.delete(ev.pointerId) || !photo) return;
    const dx = ev.clientX - start.x;
    if (!start.d && scale === 1 && Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(ev.clientY - start.y))
      show(index - Math.sign(dx));
  });
  return (l) => {
    const pictures = (l.evidence || []).filter(
      (p) => p.rights === 'approved' && p.alt && p.source && p.src?.startsWith('/assets/'),
    );
    return pictures.length
      ? '<h2>Evidence</h2>' +
          pictures
            .map(
              (p) =>
                `<figure><button data-photo><img alt="${e(p.alt)}" src="${e(p.src)}"><span hidden>Image unavailable · Retry</span></button><figcaption><a href="${e(p.source)}">Source</a></figcaption></figure>`,
            )
            .join('')
      : '';
  };
}
