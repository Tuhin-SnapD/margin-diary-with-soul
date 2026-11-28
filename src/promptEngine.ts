import type { Entry } from './data';

export type PromptStyle = 'gentle'|'deep'|'philosophical'|'poetic'|'challenging'|'playful'|'mixed';
export type WritingProfile = {
  occupied: string; season: string; seasonNote: string; hopes: string[]; interests: string[];
  customInterest: string; style: PromptStyle; avoid: string; learnFromWriting: boolean;
  completed: boolean;
};
export type PromptItem = { id: string; text: string; label: string; source: 'curated'|'ai'; favorite?: boolean; dismissed?: boolean };
export type AIConfig = { enabled: boolean; provider: 'openai'; model: string; endpoint: string; remember: boolean };
export type PromptBatch = { date: string; prompts: PromptItem[] };
export const defaultProfile: WritingProfile = {occupied:'',season:'',seasonNote:'',hopes:[],interests:[],customInterest:'',style:'mixed',avoid:'',learnFromWriting:false,completed:false};
export const defaultAIConfig: AIConfig = {enabled:false,provider:'openai',model:'gpt-4o-mini',endpoint:'https://api.openai.com/v1/chat/completions',remember:false};
const PROFILE_KEY='margin-writing-profile', AI_KEY='margin-ai-config', PROMPTS_KEY='margin-prompt-batches', HISTORY_KEY='margin-prompt-history', FAV_KEY='margin-prompt-favorites', DISMISSED_KEY='margin-prompt-dismissed';
const uid=()=>crypto.randomUUID();
export const profileChoices={
  seasons:['A period of growth','Starting something new','Finding myself','Navigating uncertainty','Building my future','Healing and moving forward','Feeling stuck','A relatively peaceful chapter','Something else'],
  hopes:['Understanding myself better','Processing my thoughts and emotions','Finding clarity in difficult situations','Remembering everyday moments','Becoming more self-aware','Exploring my ambitions and dreams','Practising gratitude','Working through relationships','Simply having a space to express myself'],
  interests:['Relationships and connections','Family','Career and ambitions','Personal growth','Friendship','Creativity and imagination','Love and belonging','Identity and self-discovery','Memories and nostalgia','Life, philosophy and meaning','Travel and experiences','Everyday ordinary moments'],
  styles:[['gentle','Gentle and reassuring'],['deep','Deep and introspective'],['philosophical','Philosophical and curious'],['poetic','Poetic and atmospheric'],['challenging','Honest and challenging'],['playful','Playful and imaginative'],['mixed','A mixture of everything']] as [PromptStyle,string][]
};
export function loadProfile():WritingProfile {try{return {...defaultProfile,...JSON.parse(localStorage.getItem(PROFILE_KEY)||'{}')};}catch{return defaultProfile;}}
export function saveProfile(p:WritingProfile){localStorage.setItem(PROFILE_KEY,JSON.stringify(p));}
export function forgetProfile(){[PROFILE_KEY,PROMPTS_KEY,HISTORY_KEY,FAV_KEY,DISMISSED_KEY,'margin-profile-seen'].forEach(k=>localStorage.removeItem(k));}
export function clearPromptHistory(){[PROMPTS_KEY,HISTORY_KEY,DISMISSED_KEY].forEach(k=>localStorage.removeItem(k));}
export function loadAIConfig():AIConfig {try{return {...defaultAIConfig,...JSON.parse(localStorage.getItem(AI_KEY)||'{}')};}catch{return defaultAIConfig;}}
export function saveAIConfig(c:AIConfig){localStorage.setItem(AI_KEY,JSON.stringify(c));}
export function forgetAIConfig(){localStorage.removeItem(AI_KEY);sessionStorage.removeItem('margin-ai-key');}
export function savedKey(){return sessionStorage.getItem('margin-ai-key')||localStorage.getItem('margin-ai-key')||'';}
export function storeKey(value:string,remember:boolean){sessionStorage.removeItem('margin-ai-key');localStorage.removeItem('margin-ai-key');if(value)(remember?localStorage:sessionStorage).setItem('margin-ai-key',value);}
export function currentDay(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
export function cachedBatch():PromptBatch|undefined {try{const batches:PromptBatch[]=JSON.parse(localStorage.getItem(PROMPTS_KEY)||'[]');return batches.find(b=>b.date===currentDay());}catch{return;}}
export function saveBatch(batch:PromptBatch){let batches:PromptBatch[]=[];try{batches=JSON.parse(localStorage.getItem(PROMPTS_KEY)||'[]');}catch{};localStorage.setItem(PROMPTS_KEY,JSON.stringify([batch,...batches.filter(b=>b.date!==batch.date)].slice(0,7)));const old:string[]=[];try{old.push(...JSON.parse(localStorage.getItem(HISTORY_KEY)||'[]'));}catch{};localStorage.setItem(HISTORY_KEY,JSON.stringify([...batch.prompts.map(p=>p.text),...old].slice(0,45)));}
export function favoriteIds():string[]{try{return JSON.parse(localStorage.getItem(FAV_KEY)||'[]');}catch{return[];}}
export function savedPromptTexts():string[]{return favoriteIds();}
export function dismissedTexts():string[]{try{return JSON.parse(localStorage.getItem(DISMISSED_KEY)||'[]');}catch{return[];}}
export function toggleFavorite(text:string){const values=favoriteIds();localStorage.setItem(FAV_KEY,JSON.stringify(values.includes(text)?values.filter(x=>x!==text):[text,...values]));}
export function dismissPrompt(text:string){localStorage.setItem(DISMISSED_KEY,JSON.stringify([text,...dismissedTexts()].slice(0,40)));}
const pool=[
 ['Everyday moments','What small detail from today might you want to remember when the rest of it has blurred?','gentle'],
 ['For the curious mind','What question has been following you lately, even when you haven’t had time to answer it?','philosophical'],
 ['A softer page','Where in your life could you offer yourself a little more patience?','gentle'],
 ['A memory, returned to','What ordinary place from an earlier chapter still feels vivid when you think of it?','poetic'],
 ['A little possibility','If you could spend an unhurried afternoon learning or making something, what would draw you in?','playful'],
 ['Looking inward','Which part of your life feels most like your own choice at the moment?','deep'],
 ['A different angle','What might become possible if you let one expectation loosen its hold?','challenging'],
 ['For the daydreamer','Imagine a small room made just for the life you want to grow into. What is inside?','playful'],
 ['The things we keep','What object near you has quietly gathered a story?','poetic'],
 ['A thread to follow','What have you been returning to in your thoughts, and what might be worth listening for there?','deep'],
 ['Near and dear','What is one small way someone has made an ordinary day feel warmer?','gentle'],
 ['The wider view','What does “enough” mean to you in this particular season?','philosophical'],
 ['A note to yourself','What would you like to remember about the way you are meeting this chapter?','deep'],
 ['Little wonders','What sound, color, or passing scene made you pause recently?','poetic'],
 ['A playful question','If your current ambition had a landscape, what would it look like?','playful'],
 ['A brave honesty','Which choice feels worth making for your own reasons, even if it is not the easiest one?','challenging'],
 ['A familiar place','What do you understand differently now about a place or person from your past?','deep'],
 ['The next small step','What would progress look like if it were allowed to be quiet and imperfect?','gentle'],
 ['A day in the making','Which part of your day felt most like it belonged to you?','deep'],
 ['Small kindnesses','What kindness have you seen lately that you would like to carry with you?','gentle'],
 ['A conversation to keep','What conversation would you happily return to, and what made it stay with you?','deep'],
 ['A future memory','Picture an ordinary day in a life you would love. What tiny detail can you see?','playful'],
 ['The work of becoming','What are you learning to do in your own way, at your own pace?','gentle'],
 ['A place to wander','Where would you go for a day if the only plan were to notice things?','playful'],
 ['An old version of you','What would a younger you be glad to know about the life you have now?','poetic'],
 ['The shape of belonging','When do you feel most able to be yourself around other people?','deep'],
 ['One thing unfinished','What unfinished idea still feels quietly worth returning to?','challenging'],
 ['A sense of wonder','What have you seen or learned lately that made the world feel a little larger?','philosophical'],
 ['The familiar, anew','What part of your routine would you notice if you were seeing it for the first time?','poetic'],
 ['A gentle inventory','What has been giving you energy, however modestly, in this chapter?','gentle'],
 ['A question of courage','What would you try if you could begin without needing to be good at it?','challenging'],
 ['The people who shape us','What quality in someone close to you has changed the way you see things?','deep'],
 ['A pocket of quiet','Where do you find a little room to hear your own thoughts?','poetic'],
 ['Making room','What might you like to make more room for in the weeks ahead?','philosophical'],
 ['A detail from the past','What smell, taste, or sound can carry you back to a particular day?','poetic'],
 ['Your own definition','What does a meaningful day look like when nobody else is measuring it?','philosophical'],
 ['An unexpected turn','What small surprise has changed the direction of a day for you?','playful'],
 ['What you are tending','What relationship, project, or part of yourself would benefit from a little attention?','deep'],
 ['A good enough day','What would let you call today good enough, just as it is?','gentle'],
 ['The story beneath a choice','What value do you hope your recent choices are making room for?','challenging'],
 ['A view from elsewhere','If you could borrow someone else’s perspective for an afternoon, whose might you choose?','playful'],
 ['Things that endure','What has stayed important to you even as other things have changed?','philosophical'],
 ['A small beginning','What beginning in your life is still too new to have a name?','poetic'],
 ['A moment of ease','When did you last feel unhurried, and what made that moment possible?','gentle'],
 ['The next chapter','What would you like the next few pages of your life to have a little more of?','deep'],
 ['An ordinary treasure','What everyday thing would you miss if it quietly disappeared?','poetic'],
 ['A creative detour','What could you make just for the pleasure of seeing what happens?','playful'],
 ['A boundary of your own','Where might a kind, clear no protect something you care about?','challenging'],
 ['A note of appreciation','Who or what has made your life easier in a way you rarely stop to notice?','gentle'],
 ['The long view','What are you willing to let take the time it takes?','philosophical'],
 ['A thread of curiosity','What would you like to understand better simply because it interests you?','playful'],
];
const styleLabel=(s:string)=>profileChoices.styles.find(([id])=>id===s)?.[1]||'A thought for today';
const normalize=(v:string)=>v.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
export function curatedPrompts(profile:WritingProfile, entries:Entry[], exclude:string[]=[]):PromptItem[]{
  const interests=[...profile.interests,...profile.customInterest.split(',')].filter(Boolean);
  const recentText=profile.learnFromWriting?entries.slice(0,3).map(e=>`${e.title} ${e.content.replace(/<[^>]*>/g,' ')}`).join(' ').toLowerCase():'';
  const avoid=profile.avoid.split(/[\n,;]+/).map(normalize).filter(x=>x.length>2);
  const excluded=new Set([...exclude,...dismissedTexts()].map(normalize));
  const topicPrompts:[RegExp,string,string,string][]=[
    [/relationship|connection|love|belong/i,'Connections','What helps you feel seen and understood in the relationships you want to keep tending?','deep'],
    [/family/i,'Family','What small family ritual, old or new, would you like to carry forward?','gentle'],
    [/career|ambition|work|future/i,'A path of your own','Which part of the work you imagine for yourself feels most alive with possibility?','philosophical'],
    [/growth|self-discovery|identity/i,'Becoming','What have you learned about yourself recently that you want to make room for?','deep'],
    [/friendship/i,'Friendship','What is a small thing a friend does that makes closeness feel easy?','gentle'],
    [/creativity|imagination/i,'Making things','What idea would you follow if you let curiosity choose the next step?','playful'],
    [/memories|nostalgia/i,'A remembered day','Which detail from a past day returns to you with surprising clarity?','poetic'],
    [/philosophy|meaning/i,'A larger question','What belief about a good life has been changing shape for you?','philosophical'],
    [/travel|experience/i,'Elsewhere','What place has changed the way you notice the world around you?','poetic'],
    [/everyday|ordinary/i,'The everyday','What small, almost forgettable moment from today deserves a place in your memory?','gentle'],
  ];
  const tailored=topicPrompts.filter(([re])=>interests.some(topic=>re.test(topic))).map(([,label,text,style])=>[label,text,style] as [string,string,string]);
  if(profile.season.trim())tailored.push(['This chapter',`In this chapter you’ve described as “${profile.season.toLowerCase()}”, what would you like to give a little more room?`,'gentle']);
  if(profile.occupied.trim())tailored.push(['A thought to sit with','Of the things on your mind lately, is there one you would like to understand a little better—or simply set down on the page?','deep']);
  const candidates=[...pool,...tailored];
  const scored=candidates.map(([label,text,style],i)=>{
    let score=Math.random();
    if(profile.style==='mixed'||style===profile.style)score+=.35;
    if(interests.some(v=>text.toLowerCase().includes(v.toLowerCase().split(' ')[0])))score+=.3;
    const tokens=interests.map(v=>v.toLowerCase().split(' ')[0]).filter(v=>v.length>3);
    if(tokens.some(t=>recentText.includes(t))&&tokens.some(t=>text.toLowerCase().includes(t)))score+=.2;
    if(profile.hopes.some(h=>/remember|everyday/i.test(h))&&/ordinary|today|detail|sound|object/i.test(text))score+=.15;
    if(profile.hopes.some(h=>/ambition|dream/i.test(h))&&/work|imagine|possibility|future|choice/i.test(text))score+=.2;
    if(profile.hopes.some(h=>/clarity|process|emotion/i.test(h))&&/thought|belief|feel|understand|question/i.test(text))score+=.15;
    return {i,score,label,text,style};
  }).filter(p=>!excluded.has(normalize(p.text))&&!avoid.some(term=>normalize(p.text).includes(term)));
  const chosen=scored.sort((a,b)=>b.score-a.score).slice(0,4).sort((a,b)=>a.i-b.i);
  return chosen.map(p=>({id:uid(),text:p.text,label:p.label||styleLabel(profile.style),source:'curated'}));
}
export async function generateAI(profile:WritingProfile,entries:Entry[],config:AIConfig,key:string,exclude:string[]):Promise<PromptItem[]>{
  if(config.provider!=='openai')throw new Error('This provider is not available yet.');
  if(!key)throw new Error('Add an API key in Journal settings to use AI prompts.');
  let endpoint=config.endpoint.trim()||defaultAIConfig.endpoint;
  if(!/^https:\/\//i.test(endpoint))throw new Error('Use an HTTPS endpoint for your AI provider.');
  const context=profile.learnFromWriting?entries.slice(0,3).map(e=>({title:e.title,excerpt:e.content.replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').slice(0,350)})):[];
  const prompt={profile:{whatOccupiesTheirThoughts:profile.occupied,lifeSeason:profile.season,seasonNote:profile.seasonNote,hopes:profile.hopes,interests:[...profile.interests,profile.customInterest].filter(Boolean),preferredStyle:profile.style,avoidSubjects:profile.avoid},recentEntries:context,avoidRepeating:exclude.slice(0,20)};
  let response:Response;
  try{response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json','Authorization':`Bearer ${key}`},body:JSON.stringify({model:config.model||defaultAIConfig.model,temperature:.9,response_format:{type:'json_object'},messages:[{role:'system',content:'Write four distinct, human, thoughtful journal prompts for this person. Return only JSON: {"prompts":[{"text":"...","label":"..."}]}. Respect avoidSubjects without naming or probing them. Do not infer feelings, diagnose, psychoanalyse, or state interpretations as fact. Mix emotional depth with lightness and ordinary moments. Avoid generic gratitude prompts. Each prompt should be one natural question, original and concise. Do not repeat avoidRepeating.'},{role:'user',content:JSON.stringify(prompt)}]})});}
  catch{throw new Error('Could not reach the provider. It may block direct browser requests (CORS); try an OpenAI-compatible endpoint that permits browser access.');}
  if(!response.ok){if(response.status===401)throw new Error('The provider did not accept this API key.');if(response.status===429)throw new Error('The provider is busy or rate-limited. Try again later.');if(response.status===0)throw new Error('The provider blocked this browser request (CORS).');throw new Error(`The provider returned an error (${response.status}). Check the endpoint and model.`);}
  try{const data=await response.json();const content=data.choices?.[0]?.message?.content;const parsed=JSON.parse(content);const rows=Array.isArray(parsed)?parsed:parsed.prompts;if(!Array.isArray(rows))throw new Error();const avoid=profile.avoid.split(/[\n,;]+/).map(normalize).filter(x=>x.length>2);const recent=new Set(exclude.map(normalize));const seen=new Set<string>();const valid=rows.filter((x:any)=>{if(typeof x.text!=='string'||!x.text.trim())return false;const clean=normalize(x.text);if(recent.has(clean)||seen.has(clean)||avoid.some((term:string)=>clean.includes(term)))return false;seen.add(clean);return true;}).slice(0,5);if(valid.length<3)throw new Error();return valid.map((x:any)=>({id:uid(),text:x.text.trim(),label:typeof x.label==='string'?x.label:'A thought for today',source:'ai'}));}catch{throw new Error('The provider returned repeated, unsafe, or unexpected prompts. Try again or use the curated collection.');}
}
