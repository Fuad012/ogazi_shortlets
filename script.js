document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();
var v=function(i){return document.getElementById(i).value||'-'};
var m='Hello Ogazi Luxury Apartments, I would like to make an inquiry/booking.\nName: '+v('n')+'\nPhone: '+v('p')+'\nService: '+v('s')+'\nCity: '+v('c')+'\nCheck-in: '+v('a')+'\nCheck-out: '+v('b')+'\nGuests: '+v('g');
window.open('https://wa.me/2347048288270?text='+encodeURIComponent(m),'_blank');});
