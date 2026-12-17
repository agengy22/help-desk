var tiket = {
  id:1, no:"TKT-2612-00001", jd:"SFA tidak sinkron", kt:"SFA / Mobile",
  pr:"Tinggi", st:"ditugaskan", pl:"Budi - Bekasi", pe:"Ageng Yoga",
  at:Date.now(), fr:null, rt:null, lr:Date.now(), cs:0, cm:[], lg:[]
};
// at=dibuat, fr=respon pertama, rt=selesai, lr=terakhir pelapor membalas, cs=nilai bintang


function save(){ localStorage.setItem("unidis-pro-1", JSON.stringify(S)); }
function load(){ var r=localStorage.getItem("unidis-pro-1"); if(r) S=JSON.parse(r); else S.t=seed(); }


var H = 36e5; // 1 jam dalam milidetik
function due(t){ return t.at + S.cfg[t.pr].s * H; }          // batas selesai
function ovd(t){ return aktif(t) && due(t) < Date.now(); }   // lewat SLA?
function lvl(t){                                             // level eskalasi 0/1/2
  var w = Date.now() - t.lr, e = S.cfg[t.pr].e * H;
  return w >= 2*e ? 2 : w >= e ? 1 : 0;
}

function vList(){ return '<h1>Tiket</h1>' + tabel(); }
function R(){
  document.getElementById("app").innerHTML = (V=="list") ? vList() : vDash();
}


function vList(){ return '<h1>Tiket</h1>' + tabel(); }
function R(){
  document.getElementById("app").innerHTML = (V=="list") ? vList() : vDash();
}

// HTML: <tr data-a="open" data-i="5">
document.addEventListener("click", function(e){
  var el = e.target.closest("[data-a]"); if(!el) return;
  if(el.dataset.a == "open"){ D = +el.dataset.i; R(); }
});

// kartu: draggable="true", kolom: data-col="dikerjakan"
document.addEventListener("dragstart", e => dr = +e.target.closest(".kc").dataset.id);
document.addEventListener("dragover", e => e.target.closest(".col") && e.preventDefault());
document.addEventListener("drop", e => { /* pindahkan status tiket dr ke kolom tujuan */ });

