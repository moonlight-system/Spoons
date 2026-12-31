function symbols(){
  let list=['€','$','£','¥','₩','₹','₽','₺','₫','₴','₱','฿','₦','₪','CHF','kr','zł','Kč','Ft','R$','R','MAD','DZD','TND','CFA'];
  try{list=[...list,...Intl.supportedValuesOf('currency').map(c=>new Intl.NumberFormat('en',{style:'currency',currency:c,currencyDisplay:'narrowSymbol'}).formatToParts(0).find(p=>p.type==='currency').value)]}catch(e){}
  return[...new Set(list)].filter(c=>/^\p{Sc}$/u.test(c));
}
