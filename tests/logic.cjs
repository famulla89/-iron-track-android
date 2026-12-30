const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
let map=new Map(),storage=new Map();const context={console,crypto:require('node:crypto').webcrypto,document:{getElementById(k){if(!map.has(k))map.set(k,{innerHTML:'',textContent:'',value:'',classList:{add(){},remove(){}}});return map.get(k)}},localStorage:{getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)},window:{scrollTo(){}},navigator:{},setInterval(){},clearTimeout(){},setTimeout(){},confirm:()=>true};
vm.createContext(context);vm.runInContext(fs.readFileSync('www/app.js','utf8'),context);let run=s=>vm.runInContext(s,context);let eq=(expr,val)=>assert.equal(run(expr),val,expr);
eq('db.plan.length',20);eq('end()','2027-01-20');eq('db.plan.filter(p=>p!==5).length',12);eq('shift("2027-01-31",1)','2027-02-01');eq('validDate("2027-02-30")',false);
run("sd.sets=[1,2,3,4,5].map(reps=>({kg:12.5,reps,sec:0}));sd.factor=2;sd.mode='Leiter'");
eq('reps(sDraft())',30);eq('volume(sDraft())',375);eq('maxKg(sDraft())',12.5);
run("cd.intervals=[{min:10,speed:6,grade:0},{min:2,speed:10,grade:0},{min:5,speed:6,grade:0}];cd.unit='km/h'");eq('duration(cDraft())',17);assert.ok(Math.abs(run('dist(cDraft())')-1.833333333333)<1e-8);
run("cd.unit='Stufe'");eq('dist(cDraft())',null);run("cd.distance='2.1'");eq('dist(cDraft())',2.1);
run("sd.date=today();sd.ex='e11';sd.note='Test';saveWorkout('strength');cd.date=today();saveWorkout('cardio')");eq('db.logs.length',2);eq('stats(db.logs).days',1);eq('stats(db.logs).reps',30);eq('stats(db.logs).vol',375);eq('stats(db.logs).km',2.1);
eq('JSON.parse(localStorage.getItem(KEY)).logs.length',2);
let legacy=run("legacy({ex:[['Bizepscurls','Bizeps']],logs:[{id:1,date:'2026-12-30',name:'Bizepscurls',sets:[[12,1,0],[12,2,0],[12,3,0],[12,4,0],[12,5,0]],reps:30,vol:360}],body:[{date:'2026-12-30',kg:113}]})");assert.equal(legacy.logs[0].factor,2);run("validate(legacy({ex:[],logs:[],body:[]}))");
assert.throws(()=>run("validate({...db,plan:[]})"));
for(let page of ['home','work','plan','progress','more','devices','body','history','backup','share','day'])run('go('+JSON.stringify(page)+')');
console.log('PASS: 20-day inclusive dates, 12 planned workout days, ladder, per-side volume, cardio interval math, level vs km/h, override, unique days, persistence, legacy import, invalid backup rejection, all page templates.');
// Version 2.1: exact cumulative totals, date attribution, daily plans and integrity.
eq('awards.length',100);eq('volumeAwards.at(-1).limit',1000000000);eq('achievementData().totals.vol',375);eq('ironRank().current.limit',100);eq('ironRank().next.limit',500);eq('achievementData().items.find(x=>x.key==="v100").date',run('today()'));eq('achievementData().totals.days',1);
run('newTrainingDay(today());dayDraft.name="Schulter-Massaker";addDayExercise("e3");addDayExercise("e11");dayDraft.asTemplate=true;saveTrainingDay()');eq('db.sessions.length',1);eq('db.routines.length',1);eq('stats(db.logs).days',1);eq('sessionAt(today()).items.length',2);eq('JSON.parse(localStorage.getItem(KEY)).routines.length',1);
run('trainDayItem(0)');eq('sd.sets.length',3);eq('sd.ex', 'e3');run('sd.sets.forEach(s=>s.kg=20);saveWorkout("strength")');eq('achievementData().totals.vol',1095);eq('ironRank().current.limit',1000);eq('page','trainingDay');eq('awardReport().awards.some(x=>x.key==="v1000")',true);eq('JSON.parse(formatAwardExport("json")).volumeKg',1095);
run('db.logs.pop()');eq('ironRank().current.limit',100);run('db.logs=[]');eq('ironRank().next.limit',100);eq('achievementData().totals.vol',0);eq('achievementData().items.filter(a=>a.date).length',0);
run('let oldV2=initial();delete oldV2.sessions;delete oldV2.routines;validate(oldV2)');eq('oldV2.sessions.length',0);assert.throws(()=>run('validate({...db,sessions:[{date:today(),name:"bad",items:[{ex:"missing"}]}]})'));
for(let page of ['home','trainingDays','trainingDay','awards','awardExport'])run('go('+JSON.stringify(page)+')');run('newTrainingDay(today())');eq('page','dayForm');
// Boundary: huge levels are cumulative (not a single lift), no overshoot or double counting.
run('let massive={kind:"strength",date:today(),factor:2,sets:Array.from({length:200},()=>({kg:2000,reps:10000,sec:0}))}');eq('achievementData([massive],[]).totals.vol',8000000000);eq('ironRank(achievementData([massive],[])).next',null);eq('achievementData([massive],[]).items.filter(a=>a.type==="vol"&&a.date).length',21);
console.log('PASS 2.1: 100 awards, exact cumulative volume, 1bn threshold, plan/template creation, day prefill and return, valid export, derived unlocks, old backup migration, malformed plan rejection.');

eq('skillDates([{kind:"strength",date:today(),ex:"e11",mode:"Normal",factor:1,sets:Array.from({length:4},()=>({kg:10,reps:12,sec:0}))}]).has("s12")',true);eq('skillDates([{kind:"strength",date:today(),ex:"e11",mode:"Normal",factor:1,sets:Array.from({length:4},()=>({kg:10,reps:12,sec:0}))}]).has("s4")',true);console.log('PASS mini missions and feedback.');

eq('muscleAwards.length',55);eq('new Set(awards.map(a=>a.key)).size',100);eq('muscleData([{kind:"strength",ex:"e11",date:today(),sets:Array(5).fill({kg:10,reps:12,sec:0}),factor:1}]).sums.Bizeps',5);eq('muscleData([{kind:"strength",ex:"e11",date:today(),sets:Array(5).fill({kg:10,reps:12,sec:0}),factor:1}]).dates.has("gBizeps1")',true);run('go("exerciseLevels")');console.log('PASS 55 muscle medals, 100 unique badges, per-exercise page.');
