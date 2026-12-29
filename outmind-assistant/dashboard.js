'use strict'
const el=id=>document.getElementById(id),bridge='http://127.0.0.1:43187'
const statusText=t=>el('status').textContent=t
const request=(action,data={})=>window.opener?.postMessage({action,data},bridge)
let channel,auth
window.addEventListener('message',e=>{
 if(!window.opener||e.source!==window.opener||e.origin!==bridge)return
 const {action,data}=e.data
 if(action==='error'){statusText('Session failed. Restart from the operator session.');return}
 if(action==='start'){
  auth=new URL(data.url)
  if(auth.origin!=='https://www.tiktok.com')return
  const state=auth.searchParams.get('state')
  channel=new BroadcastChannel('outmind-'+state)
  channel.onmessage=evt=>{
   if(evt.data?.state!==state||!evt.data.code)return
   channel.postMessage('received')
   channel.close()
   statusText('Retrieving your public videos from TikTok…')
   request('exchange',evt.data)
  }
  el('connect').disabled=false
  statusText('')
 }
 if(action==='exchange'){
  el('login').hidden=true;el('feed').hidden=false
  el('name').textContent=data.creator+' · @andi.suryawann'
  el('count').textContent=data.count+' public videos returned by TikTok. Latest upload'
  el('title').textContent=data.title||'Open latest video'
  if(new URL(data.url).origin==='https://www.tiktok.com')el('title').href=data.url
  statusText('')
 }
 if(action==='demo'&&data.url.startsWith('https://discord.com/channels/960966957346226246/')){
  el('feed').hidden=true;el('receipt').hidden=false
  el('posted').textContent=el('title').textContent+' · No mentions sent.'
  el('message').href=data.url;statusText('')
 }
})
el('connect').onclick=()=>{if(window.open(auth.href,'_blank'))el('connect').disabled=true;else statusText('Allow pop-ups for TikTok sign in.')}
el('send').onclick=()=>{el('send').disabled=true;statusText('Sending preview…');request('demo')}
request('start')
