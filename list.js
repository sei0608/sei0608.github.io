let selected="すべて";
const filters=document.getElementById("filters"),cards=document.getElementById("cards"),search=document.getElementById("search");
function renderFilters(){
  filters.replaceChildren();
  categories.forEach(category=>{
    const b=document.createElement("button");b.type="button";b.textContent=category;
    b.setAttribute("aria-pressed",String(selected===category));
    b.addEventListener("click",()=>{selected=category;renderFilters();renderCards();});filters.append(b);
  });
}
function renderCards(){
  const query=search.value.trim().toLocaleLowerCase();
  const items=CATALOG.filter(item=>(selected==="すべて"||item.category===selected)&&[item.title,item.description,item.category].join(" ").toLocaleLowerCase().includes(query));
  cards.replaceChildren();
  items.forEach(item=>{
    const card=element("article","card","");
    const art=element("div","art","");art.style.setProperty("--tone",colors[item.category]||"#344d62");art.setAttribute("aria-hidden","true");
    art.append(element("span","symbol",symbols[item.category]||"▣"));
    const body=element("div","card-body","");
    const title=element("h3","","");const link=element("a","title-link",item.title);link.href=detailLink(item);title.append(link);
    body.append(element("p","tag",item.category),title,element("p","description",item.description),element("p","meta","最新 "+item.versions[0].version+" · "+item.compatibility));
    const detail=element("a","download","詳細・バージョン履歴 →");detail.href=detailLink(item);body.append(detail);
    card.append(art,body);cards.append(card);
  });
  document.getElementById("count").textContent=items.length+" 件";
  document.getElementById("empty").hidden=items.length!==0;
}
search.addEventListener("input",renderCards);renderFilters();renderCards();
