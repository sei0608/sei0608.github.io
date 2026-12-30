let selected="すべて";
const filters=document.getElementById("filters"),cards=document.getElementById("cards"),search=document.getElementById("search");
const tagSelect=document.getElementById("tag-filter"),sort=document.getElementById("sort");
const allTags=[...new Set(CATALOG.flatMap(item=>item.tags||[]))].sort((a,b)=>a.localeCompare(b,"ja"));
const requestedTag=new URLSearchParams(location.search).get("tag")||"";
allTags.forEach(tag=>{const option=document.createElement("option");option.value=tag;option.textContent=tag;tagSelect.append(option);});
if(allTags.includes(requestedTag))tagSelect.value=requestedTag;

function normalizeText(value){return String(value||"").normalize("NFKC").toLocaleLowerCase("ja");}
function excerpt(value,limit=72){
  const text=String(value||"").trim();
  const first=(text.split(/[\r\n]+/).find(line=>line.trim())||"").trim().replace(/\s+/g," ");
  const chars=Array.from(first);
  const shortened=chars.slice(0,limit).join("").replace(/[、。\s]+$/,"");
  return shortened+(chars.length>limit||text.includes("\n")||text.includes("\r")?"…":"");
}
function renderFilters(){
  filters.replaceChildren();
  categories.forEach(category=>{
    const b=document.createElement("button");b.type="button";b.textContent=category;
    b.setAttribute("aria-pressed",String(selected===category));
    b.addEventListener("click",()=>{selected=category;renderFilters();renderCards();});filters.append(b);
  });
}
function latestDate(work){return (work.versions||[]).map(v=>v.date||"").sort().at(-1)||"";}
function makeCard(item){
  const card=element("article","card compact-card","");
  const body=element("div","card-body","");
  const header=element("div","card-heading","");
  const art=element("div","card-icon","");art.setAttribute("aria-hidden","true");
  art.style.setProperty("--tone",colors[item.category]||"#344d62");
  art.append(element("span","card-symbol",symbols[item.category]||"▣"));
  const icon=workIcon(item);if(icon){icon.onload=()=>art.replaceChildren(icon);art.append(icon);}
  const heading=element("div","card-title","");
  const title=element("h3","","");const link=element("a","title-link",item.title);link.href=detailLink(item);title.append(link);
  heading.append(element("p","tag",item.category),title);
  header.append(art,heading);
  body.append(header,element("p","description excerpt",excerpt(item.description)||"説明はまだありません。"));
  const tags=item.tags||[];
  if(tags.length){
    const tagGroup=tagList(tags.slice(0,3));
    if(tags.length>3)tagGroup.append(element("span","more-tags","+"+(tags.length-3)));
    body.append(tagGroup);
  }
  const meta=[item.versions?.[0]?.version?"v"+item.versions[0].version:"",item.compatibility].filter(Boolean).join(" · ");
  if(meta)body.append(element("p","meta",meta));
  const detail=element("a","download","詳細を見る →");detail.href=detailLink(item);
  detail.setAttribute("aria-label",item.title+" の詳細を見る");body.append(detail);
  card.append(body);return card;
}
function renderCards(){
  const terms=normalizeText(search.value).trim().split(/\s+/).filter(Boolean);
  const tagTerms=terms.filter(t=>t.startsWith("#")).map(t=>t.slice(1)).filter(Boolean);
  const words=terms.filter(t=>!t.startsWith("#"));const tag=tagSelect.value;
  const items=CATALOG.filter(item=>
    (selected==="すべて"||item.category===selected)&&(!tag||(item.tags||[]).includes(tag))&&
    tagTerms.every(t=>(item.tags||[]).some(value=>normalizeText(value).includes(t)))&&
    words.every(t=>normalizeText([item.title,item.description,item.category,...(item.tags||[])].join(" ")).includes(t))
  );
  if(sort.value==="title")items.sort((a,b)=>a.title.localeCompare(b.title,"ja"));
  if(sort.value==="new")items.sort((a,b)=>latestDate(b).localeCompare(latestDate(a)));
  cards.replaceChildren(...items.map(makeCard));
  document.getElementById("count").textContent=items.length+" / "+CATALOG.length+" 件";
  document.getElementById("empty").hidden=items.length!==0;
}
function resetFilters(){
  selected="すべて";search.value="";tagSelect.value="";sort.value="default";
  const url=new URL(location.href);url.searchParams.delete("tag");
  try{history.replaceState(null,"",url);}catch{}
  renderFilters();renderCards();
}
document.getElementById("reset-filters").addEventListener("click",resetFilters);
document.getElementById("empty-reset").addEventListener("click",resetFilters);
tagSelect.addEventListener("change",renderCards);sort.addEventListener("change",renderCards);
search.addEventListener("input",renderCards);renderFilters();renderCards();
