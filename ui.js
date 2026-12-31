// ظاهر منوها و دکمه‌ها
document.getElementById("loading")?.remove();
document.head.insertAdjacentHTML("beforeend", `<style>
html,body{margin:0;height:100%;overflow:hidden;background:#111;font-family:Vazirmatn,Tahoma,sans-serif;color:#fff;user-select:none;-webkit-user-select:none}
canvas{display:block;touch-action:none}
.panel{position:fixed;background:#000a;border-radius:10px;padding:8px 14px;font-size:14px;line-height:1.9}
#stats{top:10px;right:10px} #map{position:fixed;left:10px;top:10px;width:140px;height:140px;border-radius:50%;background:#0009;border:2px solid #fff6;direction:ltr}
#speed{position:fixed;left:16px;top:160px;font-size:20px;text-shadow:0 1px 3px #000;direction:ltr}
#stars{display:none;color:#ffd23f;font-size:20px;letter-spacing:2px;direction:ltr;text-align:right}
#law{color:#ff8a7a} #pound{color:#ffcc66}
#carName{position:fixed;left:16px;top:188px;font-size:13px;text-shadow:0 1px 3px #000}
#dead.jail{background:#0a1f3acc}
#job{display:none;position:fixed;bottom:208px;right:12px;font-size:16px;padding:10px 18px;background:#1f7a3d;touch-action:none;box-shadow:0 3px 10px #0008}
@media (max-height:480px){#job{bottom:92px;right:150px}}
#msg{position:fixed;top:22%;width:100%;text-align:center;font-size:20px;text-shadow:0 2px 6px #000;opacity:0;transition:opacity .3s;pointer-events:none}
button{font:inherit;color:#fff;background:#c0662b;border:0;border-radius:8px;padding:8px 22px;cursor:pointer}
#pause{position:fixed;top:10px;left:162px;background:#000a;padding:4px 14px}
#menu{position:fixed;inset:0;background:#000b;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:16px;line-height:2;overflow:auto}
#menu h1{margin:0;font-size:34px;color:#ffd23f}
#car{display:none;position:fixed;bottom:150px;right:12px;font-size:18px;padding:12px 24px;touch-action:none;box-shadow:0 3px 10px #0008}
.touch{display:none;position:fixed;bottom:16px;direction:ltr;gap:8px}
.touch button{width:58px;height:58px;padding:0;background:#0008;border:1px solid #fff5;touch-action:none}
#stick{display:none;position:fixed;left:16px;bottom:16px;width:136px;height:136px;border-radius:50%;background:#0006;border:2px solid #fff5;touch-action:none}
#knob{position:absolute;left:40px;top:40px;width:56px;height:56px;border-radius:50%;background:#fffc;pointer-events:none}
#act{right:12px;grid-template-columns:repeat(2,58px)}
@media (pointer:coarse){.touch{display:grid}#stick{display:block}}
#jobs{display:none;flex-direction:column;align-items:center;gap:8px;margin:auto;max-width:92vw}
#jobList button{margin:3px}
#select{display:none;flex-direction:column;align-items:center;gap:10px;margin:auto}
#select h2{margin:0;color:#ffd23f}
#chars{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
.card{display:flex;flex-direction:column;align-items:center;width:130px;padding:6px;background:#ffffff14;border:3px solid transparent}
.card.on{border-color:#ffd23f;background:#ffd23f26}
.card:disabled{opacity:.45;cursor:default}
.card img,.card .q{width:110px;height:160px}
.card .q{font-size:60px;line-height:160px}
#account{display:none;flex-direction:column;align-items:center;gap:8px;margin:auto}
#account h2{margin:0;color:#ffd23f}
#err{color:#ff8a7a;min-height:1.4em}
#account input{font:inherit;text-align:center;padding:6px 12px;border-radius:8px;border:0;width:200px;user-select:text;-webkit-user-select:text}
#go:disabled{opacity:.5}
#rotate{display:none;position:fixed;inset:0;z-index:20;background:#111;align-items:center;justify-content:center;text-align:center;font-size:22px;padding:24px}
@media (orientation:portrait) and (pointer:coarse){body.playing #rotate{display:flex}}
@media (max-height:480px){#chars .card{width:96px}.card img,.card .q{width:76px;height:110px}.card .q{line-height:110px}#select{gap:5px}}
@media (max-height:480px){#menu{gap:3px;line-height:1.5;padding:6px;justify-content:safe center}#menu h1{font-size:22px;margin:0}#menu p{margin:1px 0;font-size:12px;line-height:1.5}#menu button:not(.card){padding:5px 16px;margin:2px;font-size:14px}#who{font-size:12px}}
#hpbar{display:block;width:100%;height:8px;background:#0008;border-radius:4px;overflow:hidden}
#hp{display:block;height:100%;width:100%;background:#4cd964}
#fuelRow{display:none}
#fuelbar{display:block;width:100%;height:8px;background:#0008;border-radius:4px;overflow:hidden}
#fuel{display:block;height:100%;width:100%;background:#ffb020}
#dead{display:none;position:fixed;inset:0;z-index:15;background:#5a0000cc;align-items:center;justify-content:center;text-align:center;font-size:24px;line-height:2}
@media (max-height:480px){#stats{font-size:12px;line-height:1.5;padding:4px 10px}#stars{font-size:15px}}
@media (pointer:coarse),(max-width:700px){#stats{top:4px;right:4px;width:118px;font-size:9.5px;line-height:1.35;padding:3px 7px;background:#0007;border-radius:7px;pointer-events:none}#stats #stars{font-size:11px}#stats #hpbar,#stats #fuelbar,#stats #energy,#stats #energyRow span{height:4px!important}}
</style>`);
document.body.insertAdjacentHTML("afterbegin", `
<canvas id="map" width="160" height="160"></canvas><div id="speed"></div><div id="carName"></div>
<div class="panel" id="stats">پول نقد: <b id="money">۰</b><br>کارهای انجام‌شده: <b id="done">۰</b><br><span id="task"></span><div id="stars"></div><div id="law"></div><div id="pound"></div><div id="health">جان: <b id="hpText">۱۰۰</b><span id="hpbar"><i id="hp"></i></span></div><div id="fuelRow">بنزین: <b id="fuelText"></b><span id="fuelbar"><i id="fuel"></i></span></div></div>
<button id="pause">توقف</button><button id="car"></button><button id="job"></button><div id="msg"></div>
<div id="stick"><div id="knob"></div></div>
<div class="touch" id="act"><button data-k="Space">پرش</button><button data-k="ShiftLeft">دویدن</button><button data-k="Gas" style="display:none">گاز</button><button data-k="Brake" style="display:none">ترمز</button></div>
<div id="menu"><div id="intro" style="display:contents"><h1>شهر کویر</h1>
<div>با شغلت پول دربیاور، یا آزادانه در شهر و کویر بگرد.</div>
<div>حرکت: W A S D، جهت‌نماها یا جوی‌استیک &nbsp;|&nbsp; دویدن و گاز بیشتر: Shift<br>پرش و ترمز: Space &nbsp;|&nbsp; سوار و پیاده شدن: F یا دکمه‌ی روی صفحه<br>دوربین: کشیدن ماوس &nbsp;|&nbsp; زوم: چرخ ماوس &nbsp;|&nbsp; توقف: P</div>
<button id="start">شروع بازی</button><button id="low">گرافیک: عادی</button><div id="who"></div><button id="logout">خروج از حساب</button></div>
<div id="account"><h2>حساب بازیکن</h2>
<input id="uname" maxlength="16" placeholder="اسم کاربری" autocomplete="username"><input id="upass" type="password" maxlength="32" placeholder="رمز" autocomplete="current-password">
<div><button id="login">ورود</button> <button id="register">ثبت‌نام</button></div><div id="err"></div></div>
<div id="jobs"><h2>شغلت را انتخاب کن</h2><div id="jobList"></div><div id="jobAbout"></div>
<b>بعداً هر وقت خواستی می‌توانی شغلت را عوض کنی.</b><button id="jobGo" disabled>همین شغل را می‌خواهم</button></div>
<div id="select"><h2>کاراکترت را انتخاب کن</h2><div id="chars"></div>
<div>فقط یک بار می‌توانی انتخاب کنی</div><button id="go" disabled>بزن بریم</button></div></div>
<div id="dead">آسیب شدیدی دیدی<br>در حال رساندنت به بیمارستان...</div>
<div id="rotate">📱↻<br>گوشی را افقی بگیر</div>
`);
