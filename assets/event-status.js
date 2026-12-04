// Flips event cards, graphics, buttons and the calendar to "waitlist" the moment an event is full.
// Static statuses come from assets/event-status.json; live ones come straight from the sign-up system (counts only).
(function(){
  var LIVE='https://script.google.com/macros/s/AKfycbwlr8yv6iCICUChgi9WF06nTmx0bMIHU00T5RsAxYuN42vkbQ3meN2SSpEXeOlq2MxOAg/exec';
  window.SRCF_STATUS=window.SRCF_STATUS||{};
  function apply(st){
    for(var k in st)window.SRCF_STATUS[k]=st[k];
    document.querySelectorAll('[data-event]').forEach(function(el){
      var s=window.SRCF_STATUS[el.getAttribute('data-event')];
      if(!s||s.status!=='waitlist')return;
      if(el.dataset.wlSrc)el.src=el.dataset.wlSrc;
      if(el.dataset.wlText)el.textContent=el.dataset.wlText;
    });
    try{document.dispatchEvent(new Event('srcf-status'))}catch(e){}
  }
  function get(u,opt){return fetch(u,opt).then(function(r){return r.json()}).then(apply).catch(function(){})}
  get('assets/event-status.json?t='+Date.now(),{cache:'no-store'});
  get(LIVE,{cache:'no-store',credentials:'omit'});
})();
