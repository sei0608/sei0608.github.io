document.getElementById("profile-text").textContent=SITE_SETTINGS.introduction||"";
document.getElementById("site-intro").textContent=SITE_SETTINGS.siteIntroduction||"";
const recent=document.getElementById("recent-works");
const dateOf=work=>(work.versions||[]).map(v=>v.date||"").sort().at(-1)||"";
const latest=[...CATALOG].sort((a,b)=>dateOf(b).localeCompare(dateOf(a))).slice(0,3);
if(!latest.length)recent.append(element("p","muted","作品はまだありません。"));
latest.forEach(work=>{
  const row=element("a","recent-link","");row.href=detailLink(work);
  const label=element("span","recent-label","");
  label.append(element("small","tag",work.category),element("strong","",work.title));
  row.append(label,element("span","recent-arrow","→"));recent.append(row);
});
