// Preview only: shows the two renamed blogs, the updated links and tomorrow's two drafts. Read-only.
const http=require('http'),fs=require('fs');const L='https://skv-cms-production.up.railway.app';const D=__dirname+'/';
const N={'where-to-recycle-batteries':'2026-12-26','where-to-recycle-old-electronics':'2026-12-21','e-waste-management-rules-2022':'2026-12-27','data-destruction-methods-compared':'2026-12-27'};
const G=Object.entries(N).map(([s,d],i)=>({...JSON.parse(fs.readFileSync(D+s+'.json')),id:920+i,publishDate:d,updateDate:s.startsWith('where')?'2026-12-26':d,coverImage:{url:'/draft/'+s,width:1600,height:900}}));
const U=JSON.parse(fs.readFileSync(D+'link-updates.json'));const OLD=['where-to-recycle-batteries-chennai','where-to-recycle-old-electronics-chennai'];
http.createServer(async(q,r)=>{try{const u=new URL(q.url,L);
 if(u.pathname.startsWith('/draft/')){const s=u.pathname.slice(7);if(!N[s]){r.writeHead(404);return r.end()}r.setHeader('content-type','image/webp');return r.end(fs.readFileSync(D+s+'-banner.webp'))}
 const s=u.searchParams.get('filters[slug][$eq]');
 if(u.pathname=='/api/guides'&&s){const g=G.filter(x=>x.slug==s);if(g.length)return r.end(JSON.stringify({data:g}))}
 const f=await fetch(u);let b=Buffer.from(await f.arrayBuffer());
 if(u.pathname=='/api/guides'&&f.ok){const j=JSON.parse(b);j.data=j.data.filter(x=>!OLD.includes(x.slug)).map(x=>U[x.slug]?{...x,...U[x.slug].fields}:x);if(!s)j.data.push(...G);b=JSON.stringify(j)}
 r.writeHead(f.status,{'content-type':f.headers.get('content-type')||''});r.end(b)}catch(e){r.writeHead(502);r.end()}}).listen(1337);
