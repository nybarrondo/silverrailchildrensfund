// Flips event cards to "waitlist" when assets/event-status.json says an event is full.
(function(){
  fetch('assets/event-status.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.json()}).then(function(st){
    document.querySelectorAll('[data-event]').forEach(function(el){
      var s=st[el.getAttribute('data-event')];
      if(!s||s.status!=='waitlist')return;
      if(el.dataset.wlSrc)el.src=el.dataset.wlSrc;
      if(el.dataset.wlText)el.textContent=el.dataset.wlText;
    });
  }).catch(function(){});
})();
