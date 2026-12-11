export function normalize(s){return String(s??"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"")}

export function makeBank(D){
  const bank=[],used=new Set(), chars=D.wiki.filter(w=>w.kind==="Character"&&w.verifiedAt&&w.source);
  const wiki="https://unstable-universe-mc.fandom.com/wiki/";
  const charAnswer=(w,points=60)=>({label:w.name,aliases:[w.name,w.ign,w.alias].filter(Boolean),points,source:w.source,link:"/wiki/"+w.slug});
  function add(id,topic,level,prompt,answers){
    if(used.has(id)||!answers.length||answers.some(a=>!a.label||!a.source))return;
    used.add(id);bank.push({id,topic,level,prompt,answers});
  }
  const bySlug=slug=>chars.find(w=>w.slug===slug);
  const one=(id,topic,level,prompt,slug)=>{const w=bySlug(slug);if(w)add(id,topic,level,prompt,[charAnswer(w,level==="hard"?100:level==="normal"?75:50)])};
  add("protagonists","Characters","easy","Name one of the four protagonists.",chars.filter(w=>D.creators.some(c=>c[1]===w.slug)).map(w=>charAnswer(w,50)));
  for(const w of chars){
    if(w.alias&&normalize(w.alias)!==normalize(w.name)&&normalize(w.alias)!==normalize(w.ign))one("alias-"+w.slug,w.slug==="jaden-man"?"Pirates":"Characters",w.alias.startsWith("The ")?"normal":"easy","Who is known as "+w.alias+"?",w.slug);
    if(w.debut&&w.debutSource)add("debut-"+w.slug,"Characters","hard","Which character debuted in “"+w.debut+"”? (Name any listed character.)",chars.filter(c=>c.debut===w.debut).map(c=>charAnswer(c,100)));
  }
  // Multiple answers are restricted to records currently in the encyclopedia.
  const groups=[["mafia","Mafia",/invisible mafia/i],["pirates","Pirates",/\bpirates\b/i],["district","Kingdoms",/district 13/i],["law","LAW",/\bLAW\b/],["null","NULL",/\bNULL\b/i],["nether","Nether",/nether kingdom/i],["zam","Season 1",/(princezam|zam) empire/i]];
  for(const [id,topic,re] of groups){
    const members=chars.filter(w=>(w.affiliations||[]).some(a=>re.test(a)));
    if(members.length)add("faction-"+id,topic,"normal","Name a character listed in our wiki as a current or former "+(id==="district"?"District 13":id==="zam"?"Zam Empire":id==="nether"?"Nether Kingdom":topic)+" member.",members.map(w=>charAnswer(w, D.creators.some(c=>c[1]===w.slug)?55:85)));
  }
  one("pirate-founder","Pirates","easy","Who founded the Pirates?","jaden-man");
  one("mafia-leader","Mafia","normal","Who was a leader of the Invisible Mafia and is known as Ash?","ashswagg");
  one("nether-leader","Nether","easy","Which character leads the Nether Kingdom in the current wiki record?","clownpierce");
  one("egg-friend","Characters","easy","Who is listed as Wemmbu’s best friend?","eggchan");
  one("director","Characters","normal","Which character is known as The Director?","wifies");
  one("pirate-king","Pirates","normal","Which character held the title Pirate King?","jaden-man");
  const facts=[
    ["season-start","Season 1","hard","In what year did Season 1 begin?",["2024"],"Season_1"],
    ["season-end","Season 1","hard","In what year did Season 1 end?",["2025"],"Season_1"],
    ["mafia-arc","Mafia","easy","Which faction is associated with the Invisible Mafia Arc?",["Invisible Mafia","Mafia","The Mafia"],"Invisible_Mafia"],
    ["pirate-sea","Pirates","normal","What location did Jaden_MAN and Wemmbu take over before Jaden developed the Pirates into his civilization?",["Ranger Point"],"Pirates"],
    ["forge-location","Forge","normal","In which realm is the Forge located according to the wiki?",["Underworld","The Underworld"],"The_Forge"],
    ["null-base","NULL","hard","Where was NULL based before its move to the End?",["Purgatory"],"NULL"],
    ["nether-lieutenant","Nether","hard","Who is listed as ClownPierce’s lieutenant in the Nether Kingdom?",["FerreMC","Ferre"],"Nether_Kingdom"]
  ];
  for(const [id,topic,level,prompt,aliases,src] of facts)add(id,topic,level,prompt,[{label:aliases[0],aliases,points:level==="hard"?100:level==="normal"?75:50,source:wiki+src}]);
  const episodes=Object.entries(D.channels).filter(([k])=>D.creators.some(c=>c[1]===k)).flatMap(([k,c])=>(c.videos||[]).filter(v=>v.source&&v.verifiedAt&&v.date&&v.title).map(v=>({...v,owner:k,creator:c.name})));
  function topicFor(v){
    if(/mafia/i.test(v.title))return "Mafia";
    if(/pirate|ocean|great sea/i.test(v.title))return "Pirates";
    if(/forge|underworld/i.test(v.title))return "Forge";
    if(/nether/i.test(v.title))return "Nether";
    if(/kingdom|civilization|empire/i.test(v.title))return "Kingdoms";
    if(/\bnull\b/i.test(v.title))return "NULL";
    return v.date<="2025-01-30"?"Season 1":"Episodes";
  }
  for(const v of episodes){
    const id=v.episodeKey||v.id;
    const creator=bySlug(v.owner);
    if(!creator||!id)continue;
    add("ep-owner-"+id,topicFor(v),v.date<="2025-01-30"?"normal":"easy","Who uploaded the episode “"+v.title+"”?",[{...charAnswer(creator,v.date<="2025-01-30"?75:50),source:v.source,link:"/episodes/"+id}]);
    const words=v.title.match(/[A-Za-z][A-Za-z'-]*/g)||[];
    const candidates=words.filter(w=>w.length>=6&&!/minecraft|unstable|players|player|server|world/i.test(w)&&words.filter(x=>x.toLowerCase()===w.toLowerCase()).length===1);
    if(candidates.length){
      const word=candidates.sort((a,b)=>b.length-a.length)[0];
      const masked=v.title.replace(word,"_____");
      add("ep-word-"+id,topicFor(v),"hard","Complete "+v.creator+"’s episode title: “"+masked+"”",[{label:word,aliases:[word],points:100,source:v.source,link:"/episodes/"+id}]);
    }
  }
  for(const [id,topic,regex] of [["mafia","Mafia",/mafia/i],["pirates","Pirates",/pirate/i],["nether","Nether",/nether/i],["civilization","Kingdoms",/civilization/i]]){
    const answers=episodes.filter(v=>regex.test(v.title)).map(v=>({label:v.title,aliases:[v.title],points:v.date<="2025-01-30"?95:70,source:v.source,link:"/episodes/"+(v.episodeKey||v.id)}));
    if(answers.length>=2)add("title-"+id,topic,"hard","Name any archived episode with “"+id+"” in its title.",answers);
  }
  return bank;
}

export function seeded(seed){let h=2166136261;for(const c of seed)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return(h>>>0)/4294967296}}

export function selectRound(bank,mode,level,topic,seed,exclude=[]){
  const random=seeded(seed), pool=bank.filter(q=>(mode==="daily"||level==="mixed"||q.level===level)&&(topic==="All"||q.topic===topic));
  const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const preferred=shuffle(pool.filter(q=>!exclude.includes(q.id))), fallback=shuffle(pool.filter(q=>exclude.includes(q.id)));
  const all=[...preferred,...fallback],chosen=[],topics=new Set();
  for(const q of all)if(!topics.has(q.topic)&&chosen.length<7){chosen.push(q);topics.add(q.topic)}
  for(const q of all)if(chosen.length<7&&!chosen.includes(q))chosen.push(q);
  return chosen;
}

export function matchAnswer(q,input){const key=normalize(input);return key?q.answers.find(a=>[a.label,...a.aliases].some(s=>normalize(s)===key))||null:null}
