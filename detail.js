const id=new URLSearchParams(location.search).get("id");
const item=CATALOG.find(entry=>entry.id===id);
const root=document.getElementById("detail");
if(!item){
  root.append(element("h1","","作品が見つかりません"),element("p","","作品一覧から選び直してください。"));
}else{
  document.title=item.title+" | せいのへや";
  const icon=workIcon(item);if(icon)root.append(icon);
  root.append(element("p","eyebrow",item.category),element("h1","",item.title),element("p","lead multiline",item.description),element("p","meta",item.compatibility));
  if((item.tags||[]).length)root.append(tagList(item.tags));
  const latest=element("section","version-panel","");
  latest.append(element("h2","","最新版 "+item.versions[0].version),element("p","",item.versions[0].notes),fileLink(item.versions[0],"↓ 最新版をダウンロード"));root.append(latest);
  root.append(element("h2","history-title","バージョン履歴"));
  item.versions.forEach(version=>{
    const row=element("section","version-panel","");
    row.append(element("h3","","v"+version.version));
    if(version.date)row.append(element("p","meta",version.date));
    row.append(element("p","",version.notes||"変更内容の記載はありません。"),fileLink(version,"↓ この版をダウンロード"));root.append(row);
  });
}
