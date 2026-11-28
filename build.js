const fs=require('fs');fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist',{recursive:true});for(const f of ['index.html','style.css','app.js'])fs.copyFileSync(f,'dist/'+f);for(const p of ['chart','ideas','markets','brokers']){fs.mkdirSync('dist/'+p,{recursive:true});fs.copyFileSync('index.html','dist/'+p+'/index.html')}
fs.cpSync('assets','dist/assets',{recursive:true});
