import {writeFileSync} from 'node:fs'
const r=await fetch('https://github.com/users/SparrowO7/contributions')
if(!r.ok) throw Error(r.status)
const html=await r.text(),days=[]
for(const m of html.matchAll(/<td [^>]*data-date="([0-9-]+)"[^>]*id="(contribution-day-component-[0-9-]+)"[^>]*>/g)){
 const n=html.match(new RegExp('for="'+m[2]+'"[^>]*>(No|[0-9,]+) contribution'))
 if(n)days.push([m[1],Number(n[1].replaceAll(',',''))||0])
}
days.sort()
if(days.length<360 || !days.some(d=>d[1]))throw Error('Incomplete public calendar')
const a=days.slice(-364),v=a.map(d=>d[1]),peak=Math.max(...v)
let run=0,best=0
for(const n of v) best=Math.max(best,run=n?run+1:0)
let svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 350" width="1200" height="350"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#07111d"/><stop offset="1" stop-color="#053332"/></linearGradient></defs><rect width="1200" height="350" fill="url(#bg)" rx="22"/><g font-family="monospace" fill="#7fffd1">'
function label(x,y,text,size,c){svg+='<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+c+'">'+text+'</text>'}
label(42,57,'CONTRIBUTION CITY',25,'#82ffd0')
label(42,141,v.reduce((x,y)=>x+y,0),68,'#efffff')
label(44,177,'contributions / 52 weeks',19,'#abe8df')
label(44,235,v.filter(Boolean).length+' active days',22,'#e0fff3')
label(44,271,best+' day best streak',22,'#e0fff3')
label(44,319,'Through '+a.at(-1)[0],17,'#9ab8c9')
for(let i=0;i<364;i++){
 const k=i%52,l=Math.floor(i/52),x=427+13*k-12*l,y=155+2*k+10*l,n=v[k*7+l],h=Math.round(128*Math.sqrt(n/peak))
 const top=n?'#91ffde':'#16434a'
 svg+='<path fill="'+top+'" d="M'+x+' '+(y-h)+'l11 2 -10 8 -11 -2Z"/>'
 if(n)svg+='<path fill="#15bcaa" d="M'+(x-10)+' '+(y-h+8)+'l11 2v'+h+'l-11 -2Z"/><path fill="#137381" d="M'+(x+1)+' '+(y-h+10)+'l10 -8v'+h+'l-10 8Z"/>'
}
writeFileSync('assets/city.svg',svg+'</g></svg>')
