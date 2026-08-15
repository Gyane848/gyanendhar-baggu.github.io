(function(){
  var el = document.getElementById('typedTagline');
  var text = "I build intelligent AI systems.";
  var i = 0;
  var speed = 55;

  var cursor = document.createElement('span');
  cursor.textContent = '|';
  cursor.style.color = 'var(--mint)';
  cursor.style.animation = 'blinkCursor 0.9s steps(1) infinite';
  cursor.style.marginLeft = '2px';

  var styleTag = document.createElement('style');
  styleTag.textContent = '@keyframes blinkCursor{50%{opacity:0;}}';
  document.head.appendChild(styleTag);

  function type(){
    if(i <= text.length){
      el.textContent = text.substring(0, i);
      el.appendChild(cursor);
      i++;
      setTimeout(type, speed);
    } else {
      setTimeout(function(){ cursor.style.display = 'none'; }, 1200);
    }
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    el.textContent = text;
  } else {
    type();
  }
})();