const fs=require("fs");
const dir="content";
const posts=(fs.existsSync(dir)?fs.readdirSync(dir):[]).filter(f=>f.endsWith(".json"))
 .map(f=>({id:f.slice(0,-5),...JSON.parse(fs.readFileSync(dir+"/"+f,"utf8"))}))
 .sort((a,b)=>new Date(b.date)-new Date(a.date));
fs.writeFileSync("posts.json",JSON.stringify(posts));
