'use strict'
const params = new URLSearchParams(location.search)
history.replaceState(null, '', location.pathname)
const state = params.get('state')
const code = params.get('code')
const result = document.getElementById('result')
if (!/^[a-f0-9]{64}$/.test(state || '') || !code || code.length > 4096 || params.has('error')) {
  result.textContent = 'Authorization incomplete. Restart from the Outmind creator console.'
} else {
  // The fragment is never sent in HTTP requests. Only the local console can redeem it.
  location.replace('http://127.0.0.1:43187/return#' + new URLSearchParams({state,code}))
}
