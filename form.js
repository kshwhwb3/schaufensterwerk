/* Baut aus dem Formular eine mailto-Adresse und oeffnet das E-Mail-Programm. Kein Versand, keine Dienste, keine Cookies. */
(function(){
  var f=document.getElementById('mailform');
  if(!f)return;
  f.addEventListener('submit',function(e){
    e.preventDefault();
    var v=function(id){return (document.getElementById(id).value||'').trim();};
    var body='Guten Tag,\r\n\r\n'+(v('f-msg')||'ich möchte meine Website analysieren lassen.')+'\r\n\r\n'+
      'Name: '+v('f-name')+'\r\nBetrieb: '+v('f-betrieb')+'\r\nWebsite-Adresse: '+v('f-web')+'\r\nE-Mail: '+v('f-mail')+'\r\n\r\nViele Grüße';
    var url='mailto:tim@schaufensterwerk.de?subject='+encodeURIComponent('Anfrage über schaufensterwerk.de')+'&body='+encodeURIComponent(body);
    var n=document.getElementById('fm-note');
    if(n)n.textContent='Ihr E-Mail-Programm sollte sich jetzt geöffnet haben. Bitte prüfen Sie die Nachricht und senden Sie sie ab. Sonst schreiben Sie direkt an tim@schaufensterwerk.de.';
    window.location.href=url;
  });
})();
