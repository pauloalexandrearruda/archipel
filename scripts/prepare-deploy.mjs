import fs from 'node:fs/promises';
import path from 'node:path';
import {execSync} from 'node:child_process';

function parseArgs(argv){
 const args={out:'_site',version:''};
 for(let i=0;i<argv.length;i++){
  if(argv[i]==='--out'&&argv[i+1])args.out=argv[++i];
  else if(argv[i]==='--version'&&argv[i+1])args.version=argv[++i];
 }
 return args;
}

function detectVersion(explicit){
 if(explicit)return explicit.trim();
 try{
  const sha=execSync('git rev-parse --short HEAD',{stdio:['ignore','pipe','ignore']}).toString().trim();
  if(sha)return sha;
 }catch{}
 return new Date().toISOString().replace(/[:.]/g,'-');
}

const args=parseArgs(process.argv.slice(2));
const root=process.cwd();
const srcDir=path.resolve(root,'dist');
const outDir=path.resolve(root,args.out);
const version=detectVersion(args.version);
const dateStamp=new Date().toISOString().slice(0,10);
const displayVersion=`${dateStamp} · ${version}`;

await fs.rm(outDir,{recursive:true,force:true});
await fs.cp(srcDir,outDir,{recursive:true});

const indexPath=path.join(outDir,'index.html');
let html=await fs.readFile(indexPath,'utf8');

// Ajoute un paramètre ?v=<version> aux fichiers JS et CSS locaux pour éviter les conflits de cache après mise à jour.
html=html.replace(/(href|src)="([^":?#]+\.(?:css|js))(?:\?[^"]*)?"/g,(_,attr,file)=>`${attr}="${file}?v=${encodeURIComponent(version)}"`);
html=html.replace(/<meta name="app-version" content="[^"]*">/,`<meta name="app-version" content="${displayVersion}">`);

await fs.writeFile(indexPath,html,'utf8');
await fs.writeFile(path.join(outDir,'.nojekyll'),'','utf8');

console.log(`Site prêt dans ${outDir} (version ${displayVersion})`);
