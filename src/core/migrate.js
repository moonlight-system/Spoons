// updates recipes saved by earlier versions
function normalize(){
  [...db.rec,db.draft,db.editing].forEach(r=>{
    if(!r)return;
    r.items.forEach(x=>x.k||=uid());
    r.steps||=[];
    r.steps.forEach(st=>st.ids||=r.items.filter(x=>x.s===st.id).map(x=>x.k));
    r.items.forEach(x=>delete x.s);
  });
}
