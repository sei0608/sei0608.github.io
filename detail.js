const id=new URLSearchParams(location.search).get("id");
const item=CATALOG.find(entry=>entry.id===id);
const root=document.getElementById("detail");
const back=element("a","back-link","← 作品一覧へ");back.href="catalog.html";root.append(back);
if(!item){
  root.append(element("h1","","作品が見つかりません"),element("p","","作品一覧から選び直してください。"));
}else{
  document.title=item.title+" | "+(SITE_SETTINGS.siteName||"せいの部屋");
  const icon=workIcon(item);if(icon)root.append(icon);
  root.append(element("p","eyebrow",item.category),element("h1","",item.title));
  if(item.compatibility)root.append(element("p","meta",item.compatibility));
  if((item.tags||[]).length)root.append(tagList(item.tags));
  const about=element("section","detail-section","");
  about.append(element("h2","","作品の説明"),element("p","multiline",item.description||"説明はまだありません。"));root.append(about);
  const versions=item.versions||[];
  if(versions.length){
    const latest=element("section","version-panel latest-panel","");
    latest.append(element("p","eyebrow","LATEST"),element("h2","","最新版 v"+versions[0].version));
    if(versions[0].date)latest.append(element("p","meta",versions[0].date));
    latest.append(fileLink(versions[0],"↓ 最新版をダウンロード"));root.append(latest);
    root.append(element("h2","history-title","バージョン履歴"));
    versions.forEach(version=>{
      const row=element("section","version-panel","");
      row.append(element("h3","","v"+version.version));
      if(version.date)row.append(element("p","meta",version.date));
      if(version.notes)row.append(element("p","multiline",version.notes));
      row.append(fileLink(version,"↓ この版をダウンロード"));root.append(row);
    });
  }
}
