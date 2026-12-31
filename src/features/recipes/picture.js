// shrink before storing: browser storage is only a few MB
function pickPicture(id){
  const input=document.createElement('input');input.type='file';input.accept='image/*';input.hidden=true;document.body.append(input);
  input.onchange=()=>{const file=input.files[0];input.remove();if(!file)return;
    const reader=new FileReader(),fail=()=>alert(T('Could not use this picture'));
    reader.onerror=fail;
    reader.onload=()=>{const img=new Image();img.onerror=fail;
      img.onload=()=>{const side=Math.min(img.width,img.height),c=document.createElement('canvas');c.width=c.height=Math.min(800,side);
        c.getContext('2d').drawImage(img,(img.width-side)/2,(img.height-side)/2,side,side,0,0,c.width,c.height);
        const old=db.pics[id];db.pics[id]=c.toDataURL('image/jpeg',.82);
        try{localStorage.spoons=JSON.stringify(db)}catch(e){old?db.pics[id]=old:delete db.pics[id];alert(T('Not enough storage for this picture'))}
        open=id;tab='recipes';render()};
      img.src=reader.result};
    reader.readAsDataURL(file)};
  input.click();
}
