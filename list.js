let selected="すべて";
const filters=document.getElementById("filters"),cards=document.getElementById("cards"),search=document.getElementById("search");
const tagSelect=document.getElementById("tag-filter");
const allTags=[...new Set(CATALOG.flatMap(item=>item.tags||[]))].sort((a,b)=>a.localeCompare(b,"ja"));
const requestedTag=new URLSearchParams(location.search).get("tag")||"";
allTags.forEach(tag=>{const option=document.createElement("option");option.value=tag;option.textContent=tag;tagSelect.append(option);});
if(allTags.includes(requestedTag))tagSelect.value=requestedTag;
function renderFilters(){
  filters.replaceChildren();
  categories.forEach(category=>{
    const b=document.createElement("button");b.type="button";b.textContent=category;
    b.setAttribute("aria-pressed",String(selected===category));
    b.addEventListener("click",()=>{selected=category;renderFilters();renderCards();});filters.append(b);
  });
}
function renderCards(){
  const terms=search.value.normalize("NFKC").trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  const tagTerms=terms.filter(t=>t.startsWith("#")).map(t=>t.slice(1)).filter(Boolean);
  const words=terms.filter(t=>!t.startsWith("#"));const tag=tagSelect.value;
  const items=CATALOG.filter(item=>(selected==="すべて"||item.category===selected)&&(!tag||(item.tags||[]).includes(tag))&&tagTerms.every(t=>(item.tags||[]).some(tag=>tag.toLocaleLowerCase().includes(t)))&&words.every(t=>[item.title,item.description,item.category,...(item.tags||[])].join(" ").toLocaleLowerCase().includes(t)));
  cards.replaceChildren();
  items.forEach(item=>{
    const card=element("article","card","");
    const art=element("div","art","");art.style.setProperty("--tone",colors[item.category]||"#344d62");art.setAttribute("aria-hidden","true");
    art.append(element("span","symbol",symbols[item.category]||"▣"));
    const icon=workIcon(item);if(icon){icon.onload=()=>{art.replaceChildren(icon);};art.append(icon);}
    const body=element("div","card-body","");
    const title=element("h3","","");const link=element("a","title-link",item.title);link.href=detailLink(item);title.append(link);
    body.append(element("p","tag",item.category),title,element("p","description multiline",item.description));
    if((item.tags||[]).length)body.append(tagList(item.tags));
    body.append(element("p","meta","最新 "+item.versions[0].version+" · "+item.compatibility));
    const detail=element("a","download","詳細・バージョン履歴 →");detail.href=detailLink(item);body.append(detail);
    card.append(art,body);cards.append(card);
  });
  document.getElementById("count").textContent=items.length+" 件";
  document.getElementById("empty").hidden=items.length!==0;
}
tagSelect.addEventListener("change",renderCards);search.addEventListener("input",renderCards);renderFilters();renderCards();
