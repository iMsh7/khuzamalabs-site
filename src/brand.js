const G=JSON.parse(require('fs').readFileSync(__dirname+'/glyph.json'));
const ARM=[[41.6,-175,13.6],[58.5,-148,11.5],[75.5,-128,9.3],[88,-115,7.6],[99,-105,6.3],[107.5,-97,5.1],[114,-90,4],[118.5,-84,3.2],[122,-79,2.6],[124.5,-74.5,2.1]];
const mark=(h,dot,ctr)=>`<svg width="${h}" height="${h}" viewBox="-128 -128 256 256" style="flex:none"><g fill="${dot}">${[0,72,144,216,288].map(r=>ARM.map(([d,a,s])=>{const t=(a+r)*Math.PI/180;return `<circle cx="${(d*Math.cos(t)).toFixed(2)}" cy="${(d*Math.sin(t)).toFixed(2)}" r="${s}"/>`}).join('')).join('')}</g><circle r="10.6" fill="${ctr}"/></svg>`;
// open A: flat-topped, no crossbar; h height, s stroke, w width
const openA=(h,s,w)=>{const m=w/2,k=s*1.06,q=k*.52;return `M0 0L${m-q} ${h}H${m+q}L${w} 0H${w-k}L${m} ${((m-k)/(m-q)*h).toFixed(1)}L${k} 0Z`};
// text -> path group. '^' = open A at cap height, 'v' = open A at x-height
const word=(t,wt,gap,sw)=>{let x=0,o='';for(const c of t){let p,x0=0,x1;if(c==' '){x+=gap*3.2;continue}
 if(c=='^'){x1=wt==700?600:520;p=openA(700,sw,x1);x-=gap*.45}else if(c=='~'){x1=wt==700?500:440;p=openA(CFG.xh,sw,x1);x-=gap*.3}else [p,x0,,x1]=G[c+wt];
 o+=`<path transform="translate(${(x-x0).toFixed(1)} 0)" d="${p}"/>`;x+=x1-x0+gap;if(c=='^')x-=gap*.45;if(c=='~')x-=gap*.3}return [o,x-gap]};
const CFG={xh:530};
const svg=(parts,h,col,H=760)=>{let x=0,o='';for(const [t,wt,gap,sw] of parts){const [q,w]=word(t,wt,gap,sw);o+=`<g transform="translate(${x} 0)">${q}</g>`;x+=w+230}x-=230;return `<svg width="${x*h/H}" height="${h}" viewBox="0 ${-H} ${x} ${H}" style="flex:none;overflow:visible"><g transform="scale(1 -1)" fill="${col}">${o}</g></svg>`};
// drawn capitals: open-A geometry + command-line cut corners
const CAP={K:[430,'M0 0V700M430 700L70 350L430 0'],H:[430,'M0 0V700M430 0V700M0 350H430'],U:[430,'M0 700V120L120 0H310L430 120V700'],Z:[430,'M0 700H430L0 0H430'],M:[500,'M0 0V700L250 330L500 700V0'],L:[340,'M0 700V0H340'],B:[400,'M0 0V700H300L380 620V440L290 355H0M290 355L400 260V90L310 0H-31'],S:[400,'M400 610L310 700H90L0 610V450L90 355H310L400 260V90L310 0H90L0 90']};
const capw=(t,s)=>{let x=0,o='',pv='';for(const c of t){if(c=='^'){const w=s>90?590:540;x-=pv=='Z'||pv=='L'?15:pv=='M'?0:0;o+=`<path transform="translate(${x} 0)" d="${openA(700+0,s,w)}"/>`;x+=w+75}else{const[w,d]=CAP[c],y0=s/2,k=(700-s)/700;o+=`<path transform="translate(${x+s/2} 0)" fill="none" stroke-width="${s}" stroke-linejoin="miter" stroke-miterlimit="${c=='M'||c=='Z'?6:3}" d="${d.replace(/([ML ])(-?\d+) (\d+)/g,(m,a,X,Y)=>`${a}${X} ${CUT(c,X,Y,s,k,y0)}`).replace(/V(\d+)/g,(m,Y)=>'V'+CUT(c,0,Y,s,k,y0,1))}"/>`;x+=w+s+(c=='L'?60:85)}pv=c}return [o,x-80]};
// open stroke ends run to the full height; corners are inset by half a stroke
const ENDS={K:1,H:1,M:0,U:'700',L:'700'};
const CUT=(c,X,Y,s,k,y0)=>{if(ENDS[c]===1&&(Y==0||Y==700))return Y;if(ENDS[c]===Y)return Y;if(c=='M')return Y==0?0:Y==700?700-s*.5:Y;return (y0+Y*k).toFixed(1)};
const caps=(h,col,labs=true)=>{const[a,w]=capw('KHUZ^M^',112);const[b,w2]=capw('L^BS',62);const X=labs?w+260+w2:w;return `<svg width="${X*h/700}" height="${h}" viewBox="0 -700 ${X} 700" style="flex:none;overflow:visible"><defs><clipPath id="cc${++N}"><rect x="-50" y="0" width="${X+100}" height="700"/></clipPath></defs><g transform="scale(1 -1)" fill="${col}" stroke-width="0" ><g clip-path="url(#cc${N})">${(a+(labs?`<g transform="translate(${w+260} 0)">${b}</g>`:'')).replace(/fill="none"/g,`fill="none" stroke="${col}"`)}</g></g></svg>`};let N=0;
const low=(h,col,k='k')=>svg([[k+'huz~m~',700,80,112],['l~bs',400,80,64]],h,col);
module.exports={caps,low,mark,svg,CFG,G};
