// 作品ごとに固有の id を指定します。versions は新しい順に並べます。
// file には downloads/ファイル名 または https:// から始まる配布 URL を指定できます。
const CATALOG = [
  {
    tags:["便利","座標","ブラウザー"],id:"coordinate-note",title:"座標メモ",category:"ツール",compatibility:"ブラウザー",
    description:"座標とメモを入力して、一覧にまとめる小さなツール。",
    versions:[
      {version:"1.1",date:"2026-12-30",notes:"入力例を表示するボタンを追加。",file:"downloads/coordinate-note.html"},
      {version:"1.0",date:"2026-12-29",notes:"初回サンプル。",file:"downloads/coordinate-note-v1.0.html"}
    ]
  },
  {
    tags:["サバイバル","アイテム"],id:"morning-gift",title:"朝の贈り物",category:"データパック",compatibility:"対応版を設定してください",
    description:"データパック配布用のサンプル枠です。自分の ZIP に差し替えてください。",
    versions:[{version:"サンプル",date:"",notes:"配布枠の仮ファイルです。",file:"downloads/datapack-sample.zip"}]
  },
  {
    tags:["自然","色","素材"],id:"forest-palette",title:"森の色パレット",category:"テクスチャ",compatibility:"素材サンプル",
    description:"森をイメージした色見本 PNG のサンプル素材。",
    versions:[{version:"1.0",date:"",notes:"色見本素材。",file:"downloads/palette-sample.zip"}]
  },
  {
    tags:["冒険","道具"],id:"adventurer-tools",title:"冒険者の道具",category:"MOD",compatibility:"対応版・ローダーを設定してください",
    description:"MOD 配布用のサンプル枠です。実際の配布ファイルに差し替えてください。",
    versions:[{version:"サンプル",date:"",notes:"配布枠の仮ファイルです。",file:"downloads/mod-sample.zip"}]
  },
  {
    tags:["自然","サバイバル"],id:"small-island",title:"小さな島",category:"ワールド",compatibility:"対応版を設定してください",
    description:"ワールド配布用のサンプル枠です。自分のワールド ZIP に差し替えてください。",
    versions:[{version:"サンプル",date:"",notes:"配布枠の仮ファイルです。",file:"downloads/world-sample.zip"}]
  }
];
