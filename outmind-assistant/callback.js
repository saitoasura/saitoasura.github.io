'use strict'
const params = new URLSearchParams(location.search)
history.replaceState(null,'',location.pathname)
const state=params.get('state'),code=params.get('code'),result=document.getElementById('result')
if(!/^[a-f0-9]{64}$/.test(state||'')||!code||code.length>4096||params.has('error')){
 result.textContent='Authorization incomplete. Return to the creator dashboard to retry.'
}else{
 const channel=new BroadcastChannel('outmind-'+state)
 channel.onmessage=e=>{if(e.data==='received'){channel.close();result.textContent='Authorization received. Return to the dashboard.';window.close()}}
 channel.postMessage({code,state})
 setTimeout(()=>{channel.close();result.textContent='Return to the dashboard. If the session expired, start again.'},5000)
}
