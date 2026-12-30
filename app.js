const categories=["すべて","ツール","データパック","MOD","テクスチャ","ワールド"];
const colors={"ツール":"#285363","データパック":"#365b40","MOD":"#58446a","テクスチャ":"#665332","ワールド":"#31596b"};
const symbols={"ツール":"▣","データパック":"▤","MOD":"◆","テクスチャ":"▦","ワールド":"◈"};
function element(tag,cls,content){const el=document.createElement(tag);el.className=cls;el.textContent=content;return el;}
function detailLink(item){return "detail.html?id="+encodeURIComponent(item.id);}
function fileLink(version,label){
  const a=element("a","download",label);
  try{
    const url=new URL(version.file,document.baseURI);
    if(!["http:","https:","file:"].includes(url.protocol)) throw new Error();
    a.href=version.file;
    if (!version.file.toLowerCase().startsWith("http://") && !version.file.toLowerCase().startsWith("https://")) {
      url.searchParams.set("v",window.siteAssetStamp||String(Date.now()));
      a.href=url.href;
      a.setAttribute("download","");
    }
  }catch{a.removeAttribute("href");a.textContent="配布先を確認してください";}
  return a;
}

function tagList(tags){
  const group=element("div","tag-list","");
  tags.forEach(tag=>{
    const a=element("a","tag-chip","# "+tag);
    a.href="index.html?tag="+encodeURIComponent(tag)+"#catalog";
    group.append(a);
  });
  return group;
}

const xLink=document.getElementById("x-link");
if(xLink && SITE_SETTINGS.xUrl){
  try{
    const url=new URL(SITE_SETTINGS.xUrl);
    if(["https:","http:"].includes(url.protocol)){
      xLink.href=url.href;xLink.target="_blank";xLink.rel="noopener noreferrer";xLink.hidden=false;
    }
  }catch{}
}
