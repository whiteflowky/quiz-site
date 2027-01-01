document.addEventListener('DOMContentLoaded',()=>{
  const page=document.querySelector('#authPage'), open=document.querySelector('#authBtn'), close=document.querySelector('#closeAuth'), submit=document.querySelector('#authSubmit'), switcher=document.querySelector('#authSwitch'), forgot=document.querySelector('#forgotPassword');
  let register=false;
  const show=()=>page?.classList.remove('hidden');
  const message=t=>typeof toast==='function'&&toast(t);
  open?.addEventListener('click',show);
  close?.addEventListener('click',()=>page?.classList.add('hidden'));
  switcher?.addEventListener('click',()=>{register=!register;document.querySelector('#authTitle').textContent=register?'注册知问':'登录知问';submit.textContent=register?'注册':'登录';switcher.textContent=register?'已有账号？登录':'还没有账号？注册'});
  submit?.addEventListener('click',async()=>{const email=document.querySelector('#authEmail').value.trim(),password=document.querySelector('#authPassword').value;if(!email||!password){message('请输入邮箱和密码');return}const result=register?await sb.auth.signUp({email,password,options:{emailRedirectTo:location.href}}):await sb.auth.signInWithPassword({email,password});if(result.error){message(result.error.message);return}message(register?'注册成功，请检查邮箱验证':'登录成功');page?.classList.add('hidden');if(typeof updateUser==='function')updateUser();if(typeof home==='function')home();routeAfterLogin(result.data.user)});
  forgot?.addEventListener('click',async()=>{const email=prompt('请输入注册邮箱');if(!email)return;const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.href});message(error?error.message:'重置链接已发送')});
});
function generatedAvatar(seed){let h=0;for(let i=0;i<seed.length;i++)h=(h*31+seed.charCodeAt(i))>>>0;const hue=h%360;const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="28" fill="hsl(${hue},70%,55%)"/><circle cx="35" cy="42" r="8" fill="white"/><circle cx="65" cy="42" r="8" fill="white"/><path d="M28 68 Q50 82 72 68" fill="none" stroke="white" stroke-width="7" stroke-linecap="round"/></svg>`;return 'data:image/svg+xml,'+encodeURIComponent(svg)}
function setAvatar(user){const a=document.querySelector('.avatar');if(!a)return;if(user){a.textContent='';a.style.backgroundImage=`url("${generatedAvatar(user.id||user.email)}")`;a.style.backgroundSize='cover'}else{a.textContent='游';a.style.backgroundImage='none'}}
document.addEventListener('DOMContentLoaded',()=>{setAvatar(null);if(sb)sb.auth.getUser().then(({data})=>{if(data.user){setAvatar(data.user);updateAdminLink(data.user)}})});
async function routeAfterLogin(user){const {data}=await sb.from('profiles').select('role').eq('id',user.id).single();if(data?.role==='admin')location.href='admin.html';else if(typeof home==='function')home()}

async function updateAdminLink(user){const link=document.querySelector('#adminLink');if(!link||!user||!sb)return;const {data}=await sb.from('profiles').select('role').eq('id',user.id).single();link.classList.toggle('hidden',data?.role!=='admin');link.style.display=data?.role==='admin'?'inline-flex':'none'}



setInterval(async()=>{if(!window.sb)return;const {data}=await sb.auth.getUser();if(data.user)updateAdminLink(data.user)},2000);
document.addEventListener('DOMContentLoaded',()=>{const clock=document.querySelector('#studyClock');if(clock){const update=()=>clock.textContent='当前时间 '+new Intl.DateTimeFormat('zh-CN',{hour:'2-digit',minute:'2-digit',second:'2-digit'}).format(new Date());update();setInterval(update,1000)}});
