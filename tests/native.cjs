const {execFileSync:run}=require('node:child_process'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const folder=fs.mkdtempSync(path.join(os.tmpdir(),'neeram-'));
try{for(const file of fs.readdirSync('tests').filter(x=>x.endsWith('.cpp'))){
 const out=path.join(folder,'test');
 run(process.env.CXX||'c++',['-std=c++17',file==='People.cpp'?'-O2':'-O1','-Icore','tests/'+file,'-o',out],{stdio:'inherit'});
 run(out,[],{stdio:'inherit'});
}}finally{fs.rmSync(folder,{recursive:true,force:true})}
