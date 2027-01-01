document.addEventListener('DOMContentLoaded',()=>{
  const page=document.querySelector('#authPage'), open=document.querySelector('#authBtn'), close=document.querySelector('#closeAuth'), submit=document.querySelector('#authSubmit'), switcher=document.querySelector('#authSwitch'), forgot=document.querySelector('#forgotPassword');
  let register=false;
  const show=()=>page?.classList.remove('hidden');
  const message=t=>typeof toast==='function'&&toast(t);
  open?.addEventListener('click',show);
  close?.addEventListener('click',()=>page?.classList.add('hidden'));
  switcher?.addEventListener('click',()=>{register=!register;document.querySelector('#authTitle').textContent=register?'注册知问':'登录知问';submit.textContent=register?'注册':'登录';switcher.textContent=register?'已有账号？登录':'还没有账号？注册'});
  submit?.addEventListener('click',async()=>{const email=document.querySelector('#authEmail').value.trim(),password=document.querySelector('#authPassword').value;if(!email||!password){message('请输入邮箱和密码');return}const result=register?await sb.auth.signUp({email,password,options:{emailRedirectTo:location.href}}):await sb.auth.signInWithPassword({email,password});if(result.error){message(result.error.message);return}message(register?'注册成功，请检查邮箱验证':'登录成功');page?.classList.add('hidden');if(typeof updateUser==='function')updateUser();if(typeof home==='function')home()});
  forgot?.addEventListener('click',async()=>{const email=prompt('请输入注册邮箱');if(!email)return;const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.href});message(error?error.message:'重置链接已发送')});
});
