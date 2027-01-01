let questions=[{id:1,bank:'思想道德与法治',q:'新时代大学生要立大志、明大德、成大才、担大任。以下理解正确的是？',opts:['把个人理想融入国家和民族事业','只关注个人成绩与就业','理想目标越高越脱离现实越好','道德修养与专业学习无关'],a:0,exp:'个人理想只有同国家的前途、民族的命运相结合才有意义。'},{id:2,bank:'计算机基础',q:'HTML 的主要作用是什么？',opts:['构建网页结构','管理数据库','编辑图片','运行操作系统'],a:0,exp:'HTML 是超文本标记语言，用于构建网页的基本结构。'},{id:3,bank:'英语四级',q:'Choose the word closest in meaning to “rapid”.',opts:['slow','quick','quiet','late'],a:1,exp:'rapid 的意思是快速的，和 quick 同义。'}];
const sb=window.supabase&&window.SUPABASE_URL&&window.SUPABASE_ANON_KEY?window.supabase.createClient(window.SUPABASE_URL,window.SUPABASE_ANON_KEY):null;
const banks=[['思想道德与法治','期末重点复习题','12 套 · 486 题','▣','#e9efff'],['计算机基础','计算机等级考试','8 套 · 320 题','⌘','#e7f8f1'],['英语四级','CET-4 高频词与真题','15 套 · 680 题','文','#fff2df']];let mistakes=JSON.parse(localStorage.getItem('mistakes')||'[]');let current=0;let selected=null;
const content=document.querySelector('#content');const now=new Date();const slogans=['今天也要稳稳进步','一点一点，积累成光','把不会的题变成会做的题','今天的努力会留下答案','先完成，再不断完善','保持好奇，持续前进','认真刷题，收获更好的自己'];const slogan=slogans[Math.floor(now.getTime()/86400000)%slogans.length];const dayLabel=new Intl.DateTimeFormat('zh-CN',{weekday:'long'}).format(now)+' · '+slogan;const dateLabel=new Intl.DateTimeFormat('zh-CN',{year:'numeric',month:'long',day:'numeric'}).format(now);const toast=t=>{let e=document.querySelector('#toast');e.textContent=t;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),2200)};
function home(){content.innerHTML=`<div class="page"><div class="hero"><div><div class="eyebrow">${dayLabel}</div><h1>早上好，林同学 👋</h1><p>今天也来完成一点小目标吧。</p></div><div class="date">${dateLabel}</div></div><div class="cards"><div class="card"><div class="metric-icon">◔</div><div class="metric">68 <small>分钟</small></div><div class="metric-label">本周学习时长</div></div><div class="card"><div class="metric-icon">✓</div><div class="metric">76 <small>题</small></div><div class="metric-label">累计完成题目</div></div><div class="card"><div class="metric-icon">↗</div><div class="metric">82% <small>正确率</small></div><div class="metric-label">近7天平均正确率</div></div></div><div class="section-head"><h2>继续学习</h2><span class="link" data-view="banks">查看全部题库 →</span></div><div class="banks">${banks.map((b,i)=>`<div class="bank-card" onclick="startQuiz(${i})"><div class="bank-top"><div class="bank-icon" style="background:${b[4]}">${b[3]}</div><span class="tag">${i===0?'进行中':'未开始'}</span></div><h3>${b[0]}</h3><p>${b[1]} · ${b[2]}</p><div class="progress"><i style="width:${i===0?62:0}%"></i></div><div class="progress-row"><span>${i===0?'已完成 62%':'开始学习'}</span><span>${i===0?'继续 →':'进入 →'}</span></div></div>`).join('')}</div><div class="section-head"><h2>最近动态</h2></div><div class="table-card"><div class="activity"><span>◉</span><span>完成了《思想道德与法治》模拟题一</span><span class="pill">正确率 90%</span></div><div class="activity"><span>◉</span><span>复习了 8 道错题</span><span class="pill">用时 12 分钟</span></div></div></div>`;bindViews()}
function banksView(){content.innerHTML=`<div class="page"><div class="hero"><div><div class="eyebrow">题库中心</div><h1>选择一个题库开始</h1><p>所有题库会在云端同步，随时随地继续学习。</p></div></div><div class="banks">${banks.map((b,i)=>`<div class="bank-card" onclick="startQuiz(${i})"><div class="bank-top"><div class="bank-icon" style="background:${b[4]}">${b[3]}</div><span class="tag">${b[2]}</span></div><h3>${b[0]}</h3><p>${b[1]}</p><div class="progress"><i style="width:${i===0?62:0}%"></i></div><div class="progress-row"><span>${i===0?'已完成 62%':'准备开始'}</span><span class="link">开始刷题 →</span></div></div>`).join('')}</div></div>`}
async function startQuiz(){
  if(sb){
    const all=[];
    for(let from=0;;from+=1000){
      const r=await sb.from("questions").select("*").range(from,from+999);
      if(r.error||!r.data?.length)break;
      all.push(...r.data);
      if(r.data.length<1000)break;
    }
    if(all.length)questions=all.map(q=>{
      let opts=q.options;
      if(!Array.isArray(opts)){try{opts=JSON.parse(opts||"[]")}catch(e){opts=[]}}
      return {id:q.id,bank:q.bank,type:q.type||"single",q:q.question,opts,a:q.answer,answers:Array.isArray(q.answers)?q.answers:[],exp:q.explanation};
    });
  }
  current=0;selected=null;quiz();
};
function quiz(){
  const q=questions[current];
  const multi=q.type==='multiple';
  if(multi&&!Array.isArray(selected))selected=[];
  const typeLabel=q.type==='multiple'?'多选题':q.type==='tf'?'判断题':'单选题';
  const optHtml=q.opts.map((o,i)=>{
    const on=multi?Array.isArray(selected)&&selected.includes(i):selected===i;
    const handler=multi?'toggleMulti('+i+')':'selected='+i+';quiz()';
    return '<label class="option '+(on?'selected':'')+'"><input type="'+(multi?'checkbox':'radio')+'" name="answer" '+(on?'checked':'')+' onchange="'+handler+'">'+String.fromCharCode(65+i)+'. '+o+'</label>';
  }).join('');
  content.innerHTML='<div class="page quiz"><span class="back" onclick="home()">← 返回学习概览</span><div class="quiz-title"><h1>'+q.bank+'</h1><span class="tag">'+(current+1)+' / '+questions.length+'</span></div><div class="question-card"><div class="q-meta">'+typeLabel+' · '+q.bank+'</div><div class="question">'+q.q+'</div>'+optHtml+'<div class="actions"><button class="btn btn-ghost" onclick="toast(\'已加入错题本\');addMistake()">标记错题</button><button class="btn btn-primary" onclick="nextQuestion()">'+(current===questions.length-1?'完成练习':'下一题 →')+'</button></div></div></div>';
}
function toggleMulti(i){if(!Array.isArray(selected))selected=[];const k=selected.indexOf(i);if(k>=0)selected.splice(k,1);else selected.push(i);quiz()}
async function addMistake(){const id=questions[current].id;if(!mistakes.includes(id)){mistakes.push(id);localStorage.setItem('mistakes',JSON.stringify(mistakes));if(sb){const {data}=await sb.auth.getUser();if(data.user)await sb.from('mistakes').upsert({user_id:data.user.id,question_id:id})}document.querySelector('#mistakeCount').textContent=mistakes.length}}async function nextQuestion(){
  const q=questions[current];
  const multi=q.type==='multiple';
  const empty=multi?(!Array.isArray(selected)||!selected.length):selected===null;
  if(empty){toast(multi?'请选择答案（可多选）':'请先选择一个答案');return}
  const correct=multi
    ?[...selected].sort((a,b)=>a-b).join(',')===[...q.answers].sort((a,b)=>a-b).join(',')
    :selected===q.a;
  const stored=multi?selected.reduce((m,i)=>m|(1<<i),0):selected;
  if(sb){const {data}=await sb.auth.getUser();if(data.user)await sb.from('question_attempts').insert({user_id:data.user.id,question_id:q.id,selected_answer:stored,is_correct:correct})}
  if(correct)toast('回答正确 ✓');else{await addMistake();toast('已记录错题，继续加油')}
  if(current<questions.length-1){current++;selected=null;setTimeout(quiz,400)}else setTimeout(home,500)
}
function bindViews(){document.querySelectorAll('[data-view]').forEach(x=>x.onclick=()=>x.dataset.view==='banks'?banksView():home())}document.querySelectorAll('.nav-item').forEach(x=>x.onclick=()=>{document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));x.classList.add('active');x.dataset.view==='banks'?banksView():home()});document.querySelector('#mistakeCount').textContent=mistakes.length;home();
async function legacyOpenAuth(){const email=prompt('请输入邮箱');if(!email)return;const password=prompt('请输入密码（至少6位）');if(!password)return;const register=confirm('确定注册新账号吗？点击取消将尝试登录');const result=register?await sb.auth.signUp({email,password}):await sb.auth.signInWithPassword({email,password});if(result.error)toast(result.error.message);else{toast(register?'注册成功，请检查邮箱验证':'登录成功');updateUser()}}
async function updateUser(){if(!sb)return;const {data}=await sb.auth.getUser();if(data.user){document.querySelector('#userName').textContent=data.user.email.split('@')[0];document.querySelector('#authBtn').textContent='退出';document.querySelector('#authBtn').onclick=async()=>{await sb.auth.signOut();location.reload()}}else document.querySelector('#authBtn').onclick=openAuth}
document.querySelector('#authBtn').onclick=openAuth;updateUser();
function activateNav(view){document.querySelectorAll('.nav-item').forEach(n=>n.classList.toggle('active',n.dataset.view===view))}
document.querySelectorAll('.nav-item').forEach(n=>n.addEventListener('click',()=>activateNav(n.dataset.view)));
let authRegister=false;function openAuth(){document.querySelector('#authPage').classList.remove('hidden');document.querySelector('#authEmail').focus()}document.querySelector('#closeAuth').onclick=()=>document.querySelector('#authPage').classList.add('hidden');document.querySelector('#authSwitch').onclick=()=>{authRegister=!authRegister;document.querySelector('#authTitle').textContent=authRegister?'注册知问':'登录知问';document.querySelector('#authSubmit').textContent=authRegister?'注册':'登录';document.querySelector('#authSwitch').textContent=authRegister?'已有账号？登录':'还没有账号？注册'};document.querySelector('#authSubmit').onclick=async()=>{if(!sb){toast('Supabase 尚未配置');return}const email=document.querySelector('#authEmail').value,password=document.querySelector('#authPassword').value;const r=authRegister?await sb.auth.signUp({email,password}):await sb.auth.signInWithPassword({email,password});if(r.error)toast(r.error.message);else{toast(authRegister?'注册成功，请查收验证邮件':'登录成功');document.querySelector('#authPage').classList.add('hidden');updateUser()}};
let phoneMode=false;document.querySelector('#phoneMode').onclick=()=>{phoneMode=!phoneMode;document.querySelector('#authEmail').placeholder=phoneMode?'手机号码，例如 +8613800000000':'邮箱地址';document.querySelector('#authPassword').classList.toggle('hidden',phoneMode);document.querySelector('#authSubmit').classList.toggle('hidden',phoneMode);document.querySelector('#authOtp').classList.toggle('hidden',!phoneMode);document.querySelector('#otpSubmit').classList.toggle('hidden',!phoneMode);document.querySelector('#authTitle').textContent=phoneMode?'手机验证码登录':'登录知问';document.querySelector('#phoneMode').textContent=phoneMode?'使用邮箱登录':'使用手机短信验证码'};document.querySelector('#authSubmit').onclick=async()=>{if(!sb){toast('Supabase 尚未配置');return}const email=document.querySelector('#authEmail').value,password=document.querySelector('#authPassword').value;const r=authRegister?await sb.auth.signUp({email,password}):await sb.auth.signInWithPassword({email,password});if(r.error)toast(r.error.message);else{toast(authRegister?'注册成功，请查收验证邮件':'登录成功');document.querySelector('#authPage').classList.add('hidden');updateUser()}};document.querySelector('#otpSubmit').onclick=async()=>{const phone=document.querySelector('#authEmail').value.trim(),token=document.querySelector('#authOtp').value.trim();const r=await sb.auth.verifyOtp({phone,token,type:'sms'});if(r.error)toast(r.error.message);else{toast('手机登录成功');document.querySelector('#authPage').classList.add('hidden');updateUser()}};const oldSwitch=document.querySelector('#authSwitch');oldSwitch.onclick=async()=>{if(phoneMode)return;authRegister=!authRegister;document.querySelector('#authTitle').textContent=authRegister?'注册知问':'登录知问';document.querySelector('#authSubmit').textContent=authRegister?'注册':'登录';oldSwitch.textContent=authRegister?'已有账号？登录':'还没有账号？注册'};


// Keep authenticated users on the signed-in dashboard
if(sb){sb.auth.onAuthStateChange((_event,session)=>{if(session?.user){const page=document.querySelector('#authPage');if(page)page.classList.add('hidden');document.querySelector('#userName').textContent=session.user.email?.split('@')[0]||'已登录';home()}})}




