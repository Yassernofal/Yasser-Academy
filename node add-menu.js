const fs = require('fs');
const path = require('path');
function getFiles(dir){
  let files = [];
  fs.readdirSync(dir, {withFileTypes:true}).forEach(f=>{
    let p = path.join(dir, f.name);
    if(f.isDirectory() && f.name !== 'pdfs' && f.name !== '.git' && f.name !== 'node_modules'){
      files = files.concat(getFiles(p));
    } else if(f.isFile() && f.name.endsWith('.html')){
      files.push(p);
    }
  });
  return files;
}
let menu = `
<style>
.menu-btn{position:fixed;top:12px;right:12px;z-index:9999;background:#0a2472;color:#fff;border:2px solid #f59e0b;width:48px;height:48px;border-radius:12px;font-size:26px;cursor:pointer;box-shadow:0 4px 10px rgba(0,0,0,0.3);}
.menu-box{display:none;position:fixed;top:68px;right:12px;z-index:9999;background:#fff;color:#0a2472;width:260px;max-width:85vw;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,0.35);overflow:hidden;text-align:right;}
.menu-box a{display:block;padding:14px 18px;color:#0a2472;text-decoration:none;font-weight:800;border-bottom:1px solid #eee;}
.menu-box a:hover{background:#fef3c7;}
.menu-overlay{display:none;position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.4);z-index:9998;}
</style>
<div class="menu-overlay" id="menuOverlay" onclick="toggleMenu()"></div>
<button class="menu-btn" onclick="toggleMenu()">☰</button>
<div class="menu-box" id="menuBox">
<a href="__ROOT__index.html">🏠 الرئيسية - Home</a>
<a href="__ROOT__grades.html">📚 المراحل الدراسية - Grades</a>
<a href="__ROOT__levels.html">🎯 المستويات - Levels</a>
<a href="__ROOT__pricing.html">💰 الأسعار والحجز - Pricing</a>
<a href="__ROOT__level-test.html">📝 اختبار المستوى - Level Test</a>
<a href="__ROOT__word-game.html">🎮 لعبة الكلمات - Word Game</a>
<a href="__ROOT__mistake.html">❌ خطأ اليوم - Mistake of Day</a>
<a href="__ROOT__testimonials.html">⭐ آراء الطلاب - Testimonials</a>
<a href="__ROOT__contact.html">📞 تواصل معنا - Contact</a>
</div>
<script>
function toggleMenu(){
  var b=document.getElementById('menuBox');
  var o=document.getElementById('menuOverlay');
  var open=b.style.display==='block';
  b.style.display=open?'none':'block';
  o.style.display=open?'none':'block';
}
</script>
`;
let files = getFiles('.');
files.forEach(file=>{
  try{
    let html = fs.readFileSync(file, 'utf8');
    if(html.includes('menu-btn')){ console.log('القائمة موجودة: '+file); return; }
    // احسب عمق الملف عشان الروابط تشتغل
    let depth = file.split(path.sep).length - 1;
    let root = '';
    for(let i=0;i<depth;i++) root += '../';
    let m = menu.replaceAll('__ROOT__', root);
    if(html.includes('<body>')){
      html = html.replace('<body>', '<body>\n' + m);
      fs.writeFileSync(file, html, 'utf8');
      console.log('تم اضافة القائمة: ' + file);
    }
  }catch(e){ console.log('مشكلة: '+file); }
});
console.log('خلص');