(function(){
 var RATE=41.5, APR=0.15, MONTHS=60; // курс USD→грн, річна ставка, термін
 var pages=['home','catalog','credit','test'];
 function show(){
  var h=(location.hash||'#home').slice(1);
  if(pages.indexOf(h)<0)h='home';
  pages.forEach(function(p){document.getElementById(p).classList.toggle('active',p===h)});
  window.scrollTo(0,0);
 }
 window.addEventListener('hashchange',show);show();
 var fmt=new Intl.NumberFormat('uk-UA',{maximumFractionDigits:0});
 function calc(){
  var price=+document.getElementById('brand').value*RATE;
  var p=+document.getElementById('pct').value;
  var down=price*p/100,loan=price-down,r=APR/12;
  var pay=loan*r/(1-Math.pow(1+r,-MONTHS));
  document.getElementById('pctVal').textContent=p+'%';
  document.getElementById('down').textContent=fmt.format(down);
  document.getElementById('loan').textContent=fmt.format(loan);
  document.getElementById('pay').textContent=fmt.format(pay);
 }
 document.getElementById('pct').addEventListener('input',calc);
 document.getElementById('brand').addEventListener('change',calc);calc();
 document.querySelectorAll('.car').forEach(function(card){
  card.addEventListener('click',function(){
   document.getElementById('brand').selectedIndex=+card.dataset.brand;
   document.getElementById('tc').selectedIndex=+card.dataset.brand;
   calc();location.hash='#credit';
  });
 });
 document.getElementById('tform').addEventListener('submit',function(e){
  e.preventDefault();
  var f=['tn','tp','te'].map(function(i){return document.getElementById(i)});
  var ok=f.every(function(x){return x.value.trim()})&&/^\S+@\S+\.\S+$/.test(f[2].value);
  document.getElementById('tmsg').textContent=ok?'Дякуємо! Ми зв’яжемося з вами для підтвердження тест-драйву.':'Заповніть усі поля та вкажіть коректний e-mail.';
  if(ok)this.reset();
 });
 var b=document.getElementById('aboutBtn'),a=document.getElementById('about');
 b.addEventListener('click',function(){var o=a.classList.toggle('show');b.setAttribute('aria-expanded',o)});
})();