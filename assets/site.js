{
const c=window.IMAD||{},q=new URLSearchParams(location.search),n=(q.get('n')||'').trim().slice(0,40);
// ?n=اسم المحل يكتب اسم الزبون بالصفحة
if(n)for(const e of document.querySelectorAll('[data-name]'))e.textContent=n;
if(n)for(const a of document.querySelectorAll('a[data-keep]')){const u=new URL(a.href);u.searchParams.set('n',n);a.href=u.href}
const msg=encodeURIComponent('مرحبا، شفت نماذج التصميم'+(n?' وبدي تصميم لـ'+n:'')),L=[];
if(c.whatsapp)L.push(['واتساب','https://wa.me/'+c.whatsapp+'?text='+msg]);
if(c.email)L.push(['إيميل','mailto:'+c.email]);
if(c.instagram)L.push(['إنستغرام','https://instagram.com/'+c.instagram]);
for(const b of document.querySelectorAll('[data-contact]'))for(const [t,h] of L){const a=document.createElement('a');a.textContent=t;a.href=h;a.className='btn';b.append(a)}
if(!L.length)for(const s of document.querySelectorAll('.cta'))s.hidden=true;
}