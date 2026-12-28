// Preview only: shows the six unpublished SKV blogs on top of the live CMS. Read-only.
const http=require('http'),fs=require('fs');const L='https://skv-cms-production.up.railway.app';const D=__dirname+'/';
const N=fs.readdirSync(D).filter(f=>f.endsWith('.json')).map(f=>f.slice(0,-5));
const G=N.map((s,i)=>{const j=JSON.parse(fs.readFileSync(D+s+'.json'));return{...(j.data||j),id:920+i,coverImage:{url:'/draft/'+s,width:1600,height:900}}});
http.createServer(async(q,r)=>{try{const u=new URL(q.url,L);
 if(u.pathname.startsWith('/draft/')){const s=u.pathname.slice(7);if(!N.includes(s)){r.writeHead(404);return r.end()}r.setHeader('content-type','image/webp');return r.end(fs.readFileSync(D+s+'-banner.webp'))}
 const s=u.searchParams.get('filters[slug][$eq]');
 if(u.pathname=='/api/guides'&&s){const g=G.filter(x=>x.slug==s);if(g.length)return r.end(JSON.stringify({data:g}))}
 const f=await fetch(u);let b=Buffer.from(await f.arrayBuffer());
 if(u.pathname=='/api/guides'&&f.ok&&!s){const j=JSON.parse(b);j.data.push(...G);b=JSON.stringify(j)}
 r.writeHead(f.status,{'content-type':f.headers.get('content-type')||''});r.end(b)}catch(e){r.writeHead(502);r.end()}}).listen(1337);
