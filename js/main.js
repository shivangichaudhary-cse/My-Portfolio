(function(){
  var $=function(s,r){return (r||document).querySelector(s)};
  var $$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;


  /* ---- swing: play once after the cover fades in, then hold the last frame ---- */
  var sw=$('#swing');
  if(sw){
    setTimeout(function(){sw.src=reduce?sw.dataset.still:sw.dataset.src},700);
    /* the play-through lasts about 3.2 s; after that she keeps swaying and floating gently */
    if(!reduce)setTimeout(function(){sw.classList.add('idle')},700+3240+250);

    /* ---- click her: a bigger push, then back to the gentle idle ---- */
    function shove(){
      if(reduce||!sw.classList.contains('ready'))return;
      sw.classList.remove('push');void sw.offsetWidth;sw.classList.add('push');
    }
    sw.addEventListener('animationend',function(e){if(e.animationName==='shove')sw.classList.remove('push')});
    sw.addEventListener('click',shove);
    sw.setAttribute('tabindex','0');sw.setAttribute('role','button');
    sw.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();shove()}});

    /* ---- "Hi" in a new language every 1.5 s, only while the page is being looked at ---- */
    var hi=$('#hi'),HI=[
      ['Hi!','English','en'],['नमस्ते','Hindi','hi'],['こんにちは','Japanese','ja'],['¡Hola!','Spanish','es'],
      ['你好','Mandarin','zh'],['Bonjour','French','fr'],['Hallo','German','de'],['안녕하세요','Korean','ko'],
      ['Ciao','Italian','it'],['Olá','Portuguese','pt'],['Привет','Russian','ru']
    ],hiIdx=0,hiTimer=null,hiOn=false;
    function hiRender(animate){
      var g=HI[hiIdx],b=hi.querySelector('b'),sm=hi.querySelector('small');
      b.textContent=g[0];b.setAttribute('lang',g[2]);sm.textContent=g[1];
      hi.classList.remove('swap');if(animate&&!reduce){void hi.offsetWidth;hi.classList.add('swap')}
    }
    function looking(){return document.visibilityState!=='hidden'}
    function hiStop(){clearInterval(hiTimer);hiTimer=null}
    function hiReset(){hiStop();if(hiIdx!==0){hiIdx=0;hiRender(false)}}
    function hiStart(){hiStop();if(!hiOn||!looking())return;hiTimer=setInterval(function(){
      if(!looking()){hiReset();return}
      hiIdx=(hiIdx+1)%HI.length;hiRender(true);
    },1500)}
    function hiSync(){if(looking())hiStart();else hiReset()}
    document.addEventListener('visibilitychange',hiSync);
    addEventListener('pagehide',hiReset);addEventListener('pageshow',hiSync);
    /* the push becomes available once the swing has finished playing */
    setTimeout(function(){sw.classList.add('ready')},700+3240+250);
    /* the greeting does not wait for anything: it appears with the cover and starts cycling */
    if(hi){hiOn=true;setTimeout(function(){hi.classList.add('show')},500);hiSync()}
  }

  /* ---- movement: reveal on scroll, each kind of element moves its own way ---- */
  var REVEAL=[
    ['main > section:not(#top) .h2','rise'],
    ['.lede, .pull, .story-head p, .more','rise'],
    ['.facts','rise'],
    ['.hello .id-col','pop'],
    ['.tb-group','rise'],['.tb-tile','pop'],
    ['.toc a','left'],
    ['.chap','left'],
    ['.proj','rise'],
    ['.viz','pop'],
    ['.next-box','pop'],
    ['.term','tilt'],
    ['.tile','pop'],
    ['.game','pop'],
    ['.bub','pop'],
    ['.jp, .jp-en','rise'],
    ['.thanks-text > *','rise'],
    ['.char-wrap','pop']
  ];
  var els=[];
  REVEAL.forEach(function(r){
    $$(r[0]).forEach(function(el){
      if(el.hasAttribute('data-anim')||el.closest('#top'))return;
      el.setAttribute('data-anim',r[1]);els.push(el);
    });
  });
  /* stagger siblings that arrive together */
  var seen=new Map();
  els.forEach(function(el){
    var par=el.parentElement,n=seen.get(par)||0;seen.set(par,n+1);
    el.style.setProperty('--d',(Math.min(n,8)*0.08).toFixed(2)+'s');
  });
  if('IntersectionObserver' in window&&!reduce){
    document.documentElement.classList.add('js');
    var rio=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting){e.target.classList.remove('pre');rio.unobserve(e.target)}});
    },{rootMargin:'0px 0px -8% 0px',threshold:.05});
    els.forEach(function(el){
      var r=el.getBoundingClientRect();
      if(r.top>window.innerHeight*.92){el.classList.add('pre');rio.observe(el)}
    });
  }

  /* ---- contact: one character, four poses, a bubble that is always there ---- */
  (function(){
    var wrap=$('#charWrap');if(!wrap)return;
    var txt=$('#talkText'),stack=$('#poseStack'),imgs=$$('.pose',stack);
    var IDLE=[
      ["Oh, looking around?",'curious'],
      ["Welcome to my little corner!",'smile-nod'],
      ["Found something interesting?",'thinking'],
      ["Don't be shy. Have a look!",'listening']
    ];
    var idleIdx=0,timer=null,active=[],touchTO=null,inView=false,lastTouch=0;
    var QUOTES=[
      "I like making things \u2014 sometimes they're programs, sometimes they're illustrations.",
      "I have a weakness for pretty interfaces and unnecessarily interesting ideas.",
      "I'm learning Japanese too. Apparently, I enjoy giving myself more things to study.",
      "I tend to collect hobbies like my browser tabs.",
      "Oh, you're exploring? I did spend quite some time making this.",
      "I like having a plan. I also like having seventeen alternatives.",
      "There are easier ways to spend an afternoon. I just find making things and learning something new more interesting."
    ],POSES=['smile-nod','curious','thinking','listening'],deck=[],lastQ=-1,poseN=0,HOVER=stack.dataset.say;
    function nextQuote(){
      if(!deck.length){
        deck=QUOTES.map(function(_,i){return i});
        for(var k=deck.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=deck[k];deck[k]=deck[j];deck[j]=t}
        if(deck[deck.length-1]===lastQ){deck.unshift(deck.pop())} /* never the same line twice in a row */
      }
      lastQ=deck.pop();return QUOTES[lastQ];
    }
    function talkBack(){
      stack.dataset.say=nextQuote();stack.dataset.pose=POSES[poseN++%POSES.length];
      begin(stack);
    }
    var items=[stack].concat($$('#links a'),[$('#mailBtn')]);
    function setPose(n){
      /* swap only once the new pose is decoded, so the old one leaves the moment the new one is there */
      var target=imgs.filter(function(im){return im.dataset.pose===n})[0];
      if(target&&!target.complete){
        target.addEventListener('load',function(){if(stack.dataset.cur===n)apply(n)},{once:true});
        stack.dataset.cur=n;return;
      }
      stack.dataset.cur=n;apply(n);
    }
    function apply(n){
      imgs.forEach(function(im){im.classList.toggle('on',im.dataset.pose===n)});
      if(n==='smile-nod'&&!reduce){stack.classList.remove('nod');void stack.offsetWidth;stack.classList.add('nod')}
    }
    stack.addEventListener('animationend',function(){stack.classList.remove('nod')});
    function show(msg,pose){
      if(txt.textContent!==msg){txt.textContent=msg;txt.classList.remove('in');void txt.offsetWidth;txt.classList.add('in')}
      setPose(pose);
    }
    function showIdle(){show(IDLE[idleIdx][0],IDLE[idleIdx][1])}
    function stopIdle(){clearInterval(timer);timer=null}
    function startIdle(){
      stopIdle();
      if(active.length||!inView||document.visibilityState==='hidden')return;
      timer=setInterval(function(){idleIdx=(idleIdx+1)%IDLE.length;showIdle()},2000);
    }
    function begin(el){
      active=active.filter(function(x){return x!==el});active.push(el);
      stopIdle();show(el.dataset.say,el.dataset.pose);
    }
    function end(el){
      active=active.filter(function(x){return x!==el});
      if(el===stack){stack.dataset.say=HOVER;stack.dataset.pose='listening'}
      if(active.length){var t=active[active.length-1];show(t.dataset.say,t.dataset.pose)}
      else{showIdle();startIdle()}
    }
    items.forEach(function(el){
      el.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')begin(el)});
      el.addEventListener('pointerleave',function(e){if(e.pointerType==='mouse')end(el)});
      el.addEventListener('focusin',function(){if(el.matches(':focus-visible'))begin(el)});
      el.addEventListener('focusout',function(){end(el)});
      /* touch: show the message on tap, never block the link, then go back to idle */
      el.addEventListener('pointerdown',function(e){
        if(e.pointerType==='mouse')return;
        clearTimeout(touchTO);active.length=0;
        if(el===stack){lastTouch=Date.now();talkBack()}else begin(el);
        touchTO=setTimeout(function(){end(el)},3500);
      });
    });
    stack.addEventListener('click',function(){if(Date.now()-lastTouch>700)talkBack()});
    stack.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();talkBack()}});
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(es){
        inView=es[0].isIntersecting;
        if(inView)startIdle();else stopIdle();
      },{threshold:.1}).observe(wrap);
    }else{inView=true;startIdle()}
    document.addEventListener('visibilitychange',function(){
      if(document.visibilityState==='hidden')stopIdle();else startIdle();
    });
  })();

  /* ---- sudoku: six empty cells; pick a cell, then a number; a wrong number turns red ---- */
  var su=$('#sudoku');
  if(su){
    var SOL='534678912672195348198342567859761423426853791713924856961537284287419635345286179';
    var BLANK=[2,22,34,46,60,75]; /* one empty cell in six different boxes, each with a single answer */
    var suNote=$('#suNote'),suPad=$('#suPad'),suLeft=BLANK.length,suSel=null;
    suPad.innerHTML=[1,2,3,4,5,6,7,8,9].map(function(n){return '<button type="button" data-n="'+n+'" aria-label="Number '+n+'">'+n+'</button>'}).join('');
    function suBuild(){
      suLeft=BLANK.length;suSel=null;
      su.innerHTML=SOL.split('').map(function(v,i){
        if(BLANK.indexOf(i)>-1)return '<button type="button" data-i="'+i+'" data-v="0" aria-label="Empty cell, row '+(Math.floor(i/9)+1)+' column '+(i%9+1)+'"></button>';
        return '<span'+(i===40?' class="g"':'')+'>'+v+'</span>';
      }).join('');
      suNote.textContent='Pick an empty cell, then a number.';
    }
    function suPick(btn){
      if(suSel)suSel.classList.remove('sel');
      suSel=btn;btn.classList.add('sel');
      suNote.textContent='Now choose a number from 1 to 9.';
    }
    function suSet(btn,v){
      var i=+btn.dataset.i;btn.dataset.v=v;btn.textContent=v||'';
      btn.classList.remove('bad');
      if(!v)return;
      if(String(v)===SOL[i]){
        btn.classList.remove('sel');btn.classList.add('ok');btn.disabled=true;suLeft--;suSel=null;
        suNote.textContent=suLeft?('Right. '+suLeft+' left, pick the next cell.'):'Solved. All six are in.';
      }else{btn.classList.add('bad');suNote.textContent=v+' is wrong there. Try another number.'}
    }
    su.addEventListener('click',function(e){var b=e.target.closest('button');if(b&&!b.disabled)suPick(b)});
    su.addEventListener('keydown',function(e){
      var b=e.target.closest('button');if(!b||b.disabled)return;
      if(/^[1-9]$/.test(e.key)){e.preventDefault();suPick(b);suSet(b,+e.key)}
      else if(e.key==='Backspace'||e.key==='Delete'){e.preventDefault();suSet(b,0)}
    });
    suPad.addEventListener('click',function(e){
      var b=e.target.closest('button');if(!b)return;
      if(!suSel){suNote.textContent='Pick an empty cell first.';return}
      suSet(suSel,+b.dataset.n);
    });
    $('#suReset').addEventListener('click',suBuild);
    suBuild();
  }

  /* ---- chess: a real 3 x 4 engine (legal moves, check, mate); black searches for a defence ---- */
  var cb=$('#chess');
  if(cb){
    var GL={K:'♚',Q:'♛',R:'♜',B:'♝',N:'♞',P:'♟'};
    var NAMES={K:'king',Q:'queen',R:'rook',B:'bishop',N:'knight',P:'pawn'};
    var W=3,H=4,FILES='abc';
    var KN=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],KG=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],BD=[[1,1],[1,-1],[-1,1],[-1,-1]],RD=[[1,0],[-1,0],[0,1],[0,-1]];
    /* board: {"b1":"wK"}; side 'w' or 'b' */
    var nm=function(f,r){return FILES[f]+(r+1)},fi=function(q){return FILES.indexOf(q[0])},ri=function(q){return +q[1]-1};
    var inb=function(f,r){return f>=0&&f<W&&r>=0&&r<H};
    function attacked(bd,q,by){
      var f=fi(q),r=ri(q),i,k,p,x,y;
      for(i=0;i<8;i++){p=bd[nm(f+KN[i][0],r+KN[i][1])];if(p&&p[0]===by&&p[1]==='N')return true;
        p=bd[nm(f+KG[i][0],r+KG[i][1])];if(p&&p[0]===by&&p[1]==='K')return true}
      var d=by==='w'?-1:1;
      [-1,1].forEach(function(df){var pp=bd[nm(f+df,r+d)];if(pp&&pp[0]===by&&pp[1]==='P')i=-99});
      if(i===-99)return true;
      var sets=[[BD,'BQ'],[RD,'RQ']];
      for(k=0;k<2;k++)for(i=0;i<sets[k][0].length;i++){
        x=f+sets[k][0][i][0];y=r+sets[k][0][i][1];
        while(inb(x,y)){p=bd[nm(x,y)];if(p){if(p[0]===by&&sets[k][1].indexOf(p[1])>-1)return true;break}x+=sets[k][0][i][0];y+=sets[k][0][i][1]}
      }
      return false;
    }
    function kingAt(bd,side){for(var q in bd)if(bd[q]===side+'K')return q}
    function pseudo(bd,side){
      var out=[];
      Object.keys(bd).forEach(function(q){
        var p=bd[q];if(p[0]!==side)return;
        var f=fi(q),r=ri(q),t=p[1],i,x,y,t2;
        if(t==='P'){
          var d=side==='w'?1:-1;
          if(inb(f,r+d)&&!bd[nm(f,r+d)])out.push([q,nm(f,r+d)]);
          [-1,1].forEach(function(df){var tq=nm(f+df,r+d),c=inb(f+df,r+d)&&bd[tq];if(c&&c[0]!==side)out.push([q,tq])});
        }else if(t==='N'||t==='K'){
          var L=t==='N'?KN:KG;
          for(i=0;i<8;i++){x=f+L[i][0];y=r+L[i][1];if(inb(x,y)){t2=bd[nm(x,y)];if(!t2||t2[0]!==side)out.push([q,nm(x,y)])}}
        }else{
          var D=t==='B'?BD:t==='R'?RD:BD.concat(RD);
          D.forEach(function(dd){
            x=f+dd[0];y=r+dd[1];
            while(inb(x,y)){t2=bd[nm(x,y)];if(t2){if(t2[0]!==side)out.push([q,nm(x,y)]);break}out.push([q,nm(x,y)]);x+=dd[0];y+=dd[1]}
          });
        }
      });
      return out;
    }
    function make(bd,m){
      var nb=Object.assign({},bd),p=nb[m[0]];delete nb[m[0]];
      if(p==='wP'&&ri(m[1])===H-1)p='wQ';
      if(p==='bP'&&ri(m[1])===0)p='bQ';
      nb[m[1]]=p;return nb;
    }
    function legal(bd,side){
      return pseudo(bd,side).filter(function(m){var nb=make(bd,m),k=kingAt(nb,side);return k&&!attacked(nb,k,side==='w'?'b':'w')});
    }
    function inCheck(bd,side){return attacked(bd,kingAt(bd,side),side==='w'?'b':'w')}
    function isMate(bd,side){return inCheck(bd,side)&&!legal(bd,side).length}
    function mateIn1(bd){return legal(bd,'w').some(function(m){return isMate(make(bd,m),'b')})}
    /* black: pick a reply that leaves white no mate in one; otherwise the one that holds out best */
    function blackReply(bd){
      var mv=legal(bd,'b'),good=[];
      mv.forEach(function(m){var nb=make(bd,m);if(!mateIn1(nb))good.push(m)});
      var pool=good.length?good:mv;
      return pool[Math.floor(Math.random()*pool.length)];
    }
    var START={b1:'wK',a2:'wQ',b4:'bK',b2:'bB'};
    var chNote=$('#chNote'),pos,sel,tg,lm,matedSq,busy,over;
    function chRender(){
      var h='';
      for(var r=H-1;r>=0;r--)for(var f=0;f<W;f++){
        var q=nm(f,r),p=pos[q],cls=((f+r)%2===0?'d':'')+(lm.indexOf(q)>-1?' lm':'')+(sel===q?' sel':'')+(matedSq===q?' mate':'')+(tg.indexOf(q)>-1?' tg':'');
        var inner=p?'<span class="'+(p[0]==='w'?'w':'k')+'">'+GL[p[1]]+'︎</span>':'';
        h+='<button type="button" class="'+cls+'" data-sq="'+q+'" aria-label="'+q+(p?', '+(p[0]==='w'?'white':'black')+' '+NAMES[p[1]]:', empty')+'">'+inner+'</button>';
      }
      cb.innerHTML=h;
    }
    function chReset(msg){
      pos=Object.assign({},START);sel=null;tg=[];lm=[];matedSq=null;busy=false;over=false;
      chNote.textContent=msg||'White to play. Mate in 2.';chRender();
    }
    var chMoves=0;
    cb.addEventListener('click',function(e){
      var btn=e.target.closest('button');if(!btn||busy||over)return;
      var q=btn.dataset.sq,p=pos[q];
      if(p&&p[0]==='w'){sel=q;tg=legal(pos,'w').filter(function(m){return m[0]===q}).map(function(m){return m[1]});chRender();return}
      if(sel===null)return;
      var mv=legal(pos,'w').filter(function(m){return m[0]===sel&&m[1]===q})[0];
      if(!mv){sel=null;tg=[];chRender();chNote.textContent='That move is not legal.';return}
      sel=null;tg=[];pos=make(pos,mv);lm=mv;chMoves++;
      if(isMate(pos,'b')){over=true;matedSq=kingAt(pos,'b');chRender();chNote.textContent=chMoves===1?'Checkmate in 1. Even faster than asked.':'Checkmate. Solved in 2.';return}
      if(!legal(pos,'b').length){chReset('Stalemate, that is a draw. Try again.');chMoves=0;return}
      if(chMoves>=2){chReset('Not mate, and the puzzle is mate in 2. Try again.');chMoves=0;return}
      busy=true;chRender();chNote.textContent='Black is thinking...';
      setTimeout(function(){
        var rp=blackReply(pos);pos=make(pos,rp);lm=rp;busy=false;chRender();
        if(!mateIn1(pos)){setTimeout(function(){chReset('Black found a defence. Try again.');chMoves=0},900);busy=true;chNote.textContent='Black found a defence...';return}
        chNote.textContent=inCheck(pos,'b')?'Black is in check, finish it.':'Black replied. Find the mate.';
      },700);
    });
    $('#chReset').addEventListener('click',function(){chMoves=0;chReset()});
    chReset();
  }

  /* ---- go: 3 x 3, you are black, captures and a simple opponent ---- */
  var goEl=$('#go');
  if(goEl){
    var goNote=$('#goNote'),G,turn,hist,passes,gOver,gLast,gBusy;
    function nbrs(i){var r=Math.floor(i/3),c=i%3,o=[];if(r>0)o.push(i-3);if(r<2)o.push(i+3);if(c>0)o.push(i-1);if(c<2)o.push(i+1);return o}
    function grp(b,i){
      var col=b[i],seen={},st=[i],libs={},n=0;seen[i]=1;
      while(st.length){var x=st.pop();n++;nbrs(x).forEach(function(y){
        if(b[y]===0)libs[y]=1;else if(b[y]===col&&!seen[y]){seen[y]=1;st.push(y)}
      })}
      return {cells:Object.keys(seen).map(Number),libs:Object.keys(libs).length};
    }
    function tryPlay(b,i,col){
      if(b[i])return null;
      var nb=b.slice();nb[i]=col;var cap=0;
      nbrs(i).forEach(function(n){
        if(nb[n]===3-col){var g=grp(nb,n);if(!g.libs)g.cells.forEach(function(c){nb[c]=0;cap++})}
      });
      var own=grp(nb,i);if(!own.libs)return null;           /* no suicide */
      if(hist.indexOf(nb.join(''))>-1)return null;            /* no repeating a position */
      return {board:nb,cap:cap,libs:own.libs};
    }
    function legalMoves(col){var m=[];for(var i=0;i<9;i++){var t=tryPlay(G,i,col);if(t)m.push([i,t])}return m}
    function area(){
      var sc=[0,0,0],seen={};
      for(var i=0;i<9;i++){
        if(G[i]){sc[G[i]]++;continue}
        if(seen[i])continue;
        var st=[i],cells=[],border={};seen[i]=1;
        while(st.length){var x=st.pop();cells.push(x);nbrs(x).forEach(function(y){
          if(G[y]===0){if(!seen[y]){seen[y]=1;st.push(y)}}else border[G[y]]=1;
        })}
        var k=Object.keys(border);if(k.length===1)sc[+k[0]]+=cells.length;
      }
      return sc;
    }
    function goRender(){
      var h='';
      for(var i=0;i<9;i++){
        var r=Math.floor(i/3),c=i%3,v=G[i];
        h+='<button type="button" class="r'+r+' c'+c+(v?' occ':'')+'" data-i="'+i+'" aria-label="'+(v?(v===1?'Black':'White')+' stone':'Empty')+', row '+(r+1)+' column '+(c+1)+'">'+(v?'<i class="st '+(v===1?'b':'w')+(gLast===i?' last':'')+'"></i>':'')+'</button>';
      }
      goEl.innerHTML=h;
    }
    function goEnd(){
      gOver=true;var s=area();
      goNote.textContent='Game over. Black '+s[1]+', white '+s[2]+'. '+(s[1]>s[2]?'You win.':s[1]<s[2]?'White wins this one.':'A draw.');
      $('#goPass').disabled=true;goRender();
    }
    function goNew(){
      G=[0,0,0,0,0,0,0,0,0];turn=1;hist=[G.join('')];passes=0;gOver=false;gLast=-1;gBusy=false;
      $('#goPass').disabled=false;goNote.textContent='Your move. Surround stones to capture them.';goRender();
    }
    function goAI(){
      gBusy=false;if(gOver)return;
      var mv=legalMoves(2),best=null,bs=-99;
      mv.forEach(function(m){
        var i=m[0],t=m[1],sc=t.cap*10+(i===4?3:(i%2===0?0.5:1.5))+Math.random()*.4;
        if(t.libs===1&&!t.cap)sc-=8;
        if(sc>bs){bs=sc;best=m}
      });
      var a=area();
      if(!best||bs<0||(passes===1&&a[2]>a[1])){
        passes++;if(passes>=2){goEnd();return}
        goNote.textContent='White passes. Your move.';turn=1;return;
      }
      G=best[1].board;hist.push(G.join(''));gLast=best[0];passes=0;turn=1;
      goNote.textContent='White played'+(best[1].cap?' and captured '+best[1].cap:'')+'. Your move.';goRender();
      if(hist.length>40||!legalMoves(1).length&&!legalMoves(2).length)goEnd();
    }
    goEl.addEventListener('click',function(e){
      var b=e.target.closest('button');if(!b||gOver||gBusy||turn!==1)return;
      var i=+b.dataset.i,t=tryPlay(G,i,1);
      if(!t){goNote.textContent=G[i]?'That point is taken.':'Not there: it has no breathing room, or it repeats an earlier position.';return}
      G=t.board;hist.push(G.join(''));gLast=i;passes=0;turn=2;gBusy=true;
      goNote.textContent=t.cap?('You captured '+t.cap+'. White is thinking...'):'White is thinking...';goRender();
      setTimeout(goAI,650);
    });
    $('#goPass').addEventListener('click',function(){
      if(gOver||gBusy||turn!==1)return;
      passes++;if(passes>=2){goEnd();return}
      turn=2;gBusy=true;goNote.textContent='You passed. White is thinking...';setTimeout(goAI,650);
    });
    $('#goNew').addEventListener('click',goNew);
    goNew();
  }

  /* ---- birthday countdown: 20 January; Sunday to Saturday week gets the privileges ---- */
  (function(){
    var el=$('#bday'),btn=$('#dateBtn');if(!el||!btn)return;
    var now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate()),DAY=864e5;
    var bd=new Date(today.getFullYear(),0,20);
    if(bd<today)bd=new Date(today.getFullYear()+1,0,20);
    var left=Math.round((bd-today)/DAY);
    var tb=new Date(today.getFullYear(),0,20),ws=new Date(tb);ws.setDate(tb.getDate()-tb.getDay());   /* Sunday of this year's birthday week */
    var we=new Date(ws);we.setDate(ws.getDate()+6);
    var wk2=new Date(bd);wk2.setDate(bd.getDate()-bd.getDay());                                       /* and the coming one */
    var inWeek=(today>=ws&&today<=we)||(today>=wk2&&today<=new Date(wk2.getTime()+6*DAY));
    var html;
    if(left===0)html='Birthday privileges are now in FULL swing. Wishes are no longer optional, compliments and cute treats are very much accepted.';
    else if(inWeek)html=(left<=6?'<b>'+left+'</b> '+(left===1?'day':'days')+' left. ':'')+'B\'day week privileges are now active. Wishes, compliments and cute treats are officially welcome.';
    else html='<b class="big">'+left+'</b> '+(left===1?'day':'days')+' left until my birthday.';
    el.innerHTML='<span class="sp" style="right:10px;top:6px" aria-hidden="true">\u2728</span>'+html;
    var host=btn.closest('.aside'),COL=['#f2dc8e','#a49edc','#b4d7e8','#e5484d','#c8bfe9','#1f1d3a'];
    function burst(n){
      var hb=host.getBoundingClientRect(),tb=btn.getBoundingClientRect(),cx=tb.left-hb.left+tb.width/2,cy=tb.top-hb.top+tb.height/3;
      for(var i=0;i<n;i++){
        var c=document.createElement('i');c.className='cf';c.style.background=COL[i%COL.length];
        if(i%3===0){c.style.borderRadius='50%';c.style.width=c.style.height='9px'}
        host.appendChild(c);
        var a=-Math.PI/2+(Math.random()-.5)*2.6,v=90+Math.random()*190,dx=Math.cos(a)*v,dy=Math.sin(a)*v,fall=140+Math.random()*160;
        var an=c.animate([
          {transform:'translate('+cx+'px,'+cy+'px) rotate(0deg)',opacity:1},
          {transform:'translate('+(cx+dx)+'px,'+(cy+dy)+'px) rotate('+(Math.random()*360)+'deg)',opacity:1,offset:.45},
          {transform:'translate('+(cx+dx*1.25)+'px,'+(cy+dy+fall)+'px) rotate('+(300+Math.random()*500)+'deg)',opacity:0}
        ],{duration:1300+Math.random()*900,easing:'cubic-bezier(.2,.7,.4,1)'});
        an.onfinish=(function(el){return function(){el.remove()}})(c);
      }
    }
    btn.addEventListener('click',function(){
      var open=btn.getAttribute('aria-expanded')==='true';
      btn.classList.remove('wob');void btn.offsetWidth;btn.classList.add('wob');
      el.onanimationend=null;
      if(!open){btn.setAttribute('aria-expanded','true');el.hidden=false;el.classList.remove('out');el.classList.add('in');
        if((left===0||inWeek)&&!reduce){burst(left===0?70:34);if(left===0)setTimeout(function(){burst(40)},450)}}
      else{
        btn.setAttribute('aria-expanded','false');el.classList.remove('in');el.classList.add('out');
        var done=function(){el.hidden=true;el.classList.remove('out')};
        if(reduce)done();else el.onanimationend=done;
      }
    });
  })();

  /* ---- certificate film strips: endless auto-scroll, drag or scroll to take over, resumes after 5 s ---- */
  $$('[data-reel]').forEach(function(reel){
    var film=$('.film',reel),track=$('[data-set]',reel),W=0,pos=0,last=0,lastInput=-1e9,hover=false,running=false;
    function build(){
      $$('[data-clone]',film).forEach(function(n){n.remove()});
      var base=$$('.frame',track).filter(function(n){return !n.dataset.clone});
      W=base.length*236;
      var copies=Math.max(3,Math.ceil(film.clientWidth/W)+2),i,k;
      for(k=1;k<copies;k++)base.forEach(function(n){
        var c=n.cloneNode(true);c.dataset.clone='1';c.setAttribute('aria-hidden','true');c.tabIndex=-1;
        var im=c.querySelector('img');if(im)im.alt='';
        track.appendChild(c);
      });
      pos=W;film.scrollLeft=pos;
    }
    function wrap(){if(pos>=2*W)pos-=W;else if(pos<W)pos+=W}
    function input(){lastInput=performance.now()}
    function frame(t){
      var dt=Math.min(64,t-last);last=t;
      if(!reduce&&!hover&&!document.hidden&&t-lastInput>5000&&!drag){pos+=dt*0.045;wrap();film.scrollLeft=pos}
      requestAnimationFrame(frame);
    }
    var drag=false,sx=0,sl=0,moved=false;
    film.addEventListener('scroll',function(){
      if(Math.abs(film.scrollLeft-pos)>1.6){pos=film.scrollLeft;input();if(pos>=2*W||pos<W){wrap();film.scrollLeft=pos}}
    },{passive:true});
    film.addEventListener('wheel',input,{passive:true});
    film.addEventListener('touchstart',input,{passive:true});
    film.addEventListener('touchmove',input,{passive:true});
    film.addEventListener('keydown',input);
    film.addEventListener('mouseenter',function(){hover=true});
    film.addEventListener('mouseleave',function(){hover=false});
    film.addEventListener('pointerdown',function(e){
      if(e.pointerType!=='mouse')return;
      drag=true;moved=false;sx=e.clientX;sl=film.scrollLeft;input();
    });
    addEventListener('pointermove',function(e){
      if(!drag)return;var dx=e.clientX-sx;if(Math.abs(dx)>4){moved=true;film.classList.add('drag')}
      if(moved){film.scrollLeft=sl-dx;pos=film.scrollLeft;wrap();film.scrollLeft=pos;input()}
    });
    addEventListener('pointerup',function(){if(!drag)return;drag=false;film.classList.remove('drag');input()});
    film.addEventListener('click',function(e){if(moved){e.preventDefault();moved=false}},true);
    film.addEventListener('focusin',input);
    build();addEventListener('resize',build);
    requestAnimationFrame(function(t){last=t;frame(t)});
  });

  (function(){var d=$('#rcDate');if(!d)return;var t=new Date();function z(n){return (n<10?'0':'')+n}d.textContent=z(t.getDate())+'/'+z(t.getMonth()+1)+'/'+t.getFullYear()})();

  /* ---- volunteering impact badges ---- */
  $$('.imp').forEach(function(b){
    b.setAttribute('aria-pressed','false');
    b.addEventListener('click',function(){
      var on=b.getAttribute('aria-pressed')==='true';
      b.setAttribute('aria-pressed',on?'false':'true');
      b.firstChild.textContent=on?b.dataset.k:b.dataset.k+': coming soon';
    });
  });

  /* ---- project flip cards: the buttons that matter stay on the front; the back holds the specs ---- */
  (function(){
    var BASE=440,cards=$$('[data-fc]');if(!cards.length)return;
    cards.forEach(function(c){
      $$('.sk > *',c).forEach(function(n){var f=document.createElement('div');f.className='fit';n.parentNode.insertBefore(f,n);f.appendChild(n)});
    });
    function fitAll(){
      cards.forEach(function(c){$$('.sk',c).forEach(function(w){
        var f=w.firstChild,k=Math.min(1,w.clientWidth/BASE);
        f.style.width=BASE+'px';f.style.transform='scale('+k+')';w.style.height=Math.ceil(f.offsetHeight*k)+'px';
      })});
    }
    function set(c,on){
      c.classList.toggle('flipped',on);
      var fr=$('.fc-front',c),bk=$('.fc-back',c);
      if(on){fr.setAttribute('inert','');bk.removeAttribute('inert')}else{bk.setAttribute('inert','');fr.removeAttribute('inert')}
      $$('.fc-flip',c).forEach(function(b){b.setAttribute('aria-expanded',on)});
      var go=(on?$('.fc-flip',bk):$('.fc-flip',fr));if(go&&document.activeElement&&c.contains(document.activeElement))go.focus({preventScroll:true});
    }
    cards.forEach(function(c){
      c.addEventListener('click',function(e){
        if(e.target.closest('a'))return;
        var btn=e.target.closest('.fc-flip');
        if(btn||!e.target.closest('button'))set(c,!c.classList.contains('flipped'));
      });
    });
    fitAll();addEventListener('resize',fitAll);addEventListener('load',fitAll);
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fitAll);
  })();

  /* ---- click-through stacks (character poses, slides) ---- */
  (function(){function stack(sel,nextSel,countSel){const b=$(sel);if(!b)return;const im=[...b.querySelectorAll('img')],n=im.length,c=$(countSel);let cur=0;
      function draw(){im.forEach((m,i)=>{m.dataset.p=Math.min((i-cur+n)%n,3)});c.textContent=(cur+1)+'/'+n}
      const nx=()=>{cur=(cur+1)%n;draw()};b.addEventListener('click',nx);const bn=$(nextSel);if(bn)bn.addEventListener('click',nx);draw()}
    stack('#pstack','#pnext','#pcount');stack('#sstack','#snext','#scount')})();
  /* ---- win / lose colouring for game notes ---- */
  (function(){var W=/^(Solved\.|Checkmate|Out of cards\.)|You win\./,L=/White wins this one|Not this time/;
    ['chNote','suNote','goNote','unoCount'].forEach(function(id){var el=document.getElementById(id);if(!el)return;
      function tone(){var t=el.textContent;el.classList.toggle('win',W.test(t));el.classList.toggle('lose',!W.test(t)&&L.test(t))}
      new MutationObserver(tone).observe(el,{childList:true,characterData:true,subtree:true});tone()})})();
  /* ---- interests: click for the evidence behind each one ---- */
  (function(){const ul=$('.bubbles'),pop=$('#bubpop'),wrap=$('.bubwrap');if(!ul||!pop)return;
    const D=window.SITE_DATA.interests;
    const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
    const ROWS=[['Research','r','#research'],['Projects','p','#projects'],['Volunteering','v','#volunteering'],['Certificates','c','#certificates'],['Games','g','#play'],['Client work','w','#design'],['Own designs','o','#design']];
    let open=null;
    function close(){if(!open)return;open.classList.remove('on');open.querySelector('button').setAttribute('aria-expanded','false');open=null;pop.hidden=true;wrap.style.minHeight=''}
    function show(li){const k=li.querySelector('button').textContent.trim(),d=D[k]||{};
      const rows=ROWS.filter(r=>(r[1]!=='w'&&r[1]!=='o'&&r[1]!=='g')||(d[r[1]]||[]).length);
      const tot=ROWS.reduce((a,r)=>a+(d[r[1]]||[]).length,0);let h='<span class="bp-tot">Total <b>'+tot+'</b></span><h4>'+esc(k)+'</h4><div class="bp-stats">'+rows.map(r=>{const n=(d[r[1]]||[]).length;return '<div'+(n?'':' class="z"')+'>'+r[0]+'<b>'+n+'</b></div>'}).join('')+'</div>';
      const items=[];rows.forEach(r=>(d[r[1]]||[]).forEach(t=>items.push('<li><a href="'+r[2]+'">'+esc(t)+'</a> <span>'+r[0].toLowerCase()+'</span></li>')));
      h+=items.length?'<ul class="bp-list">'+items.join('')+'</ul>':'<p class="bp-none">Nothing here yet. <a href="#research">The research desk</a> is open.</p>';
      pop.innerHTML=h;pop.hidden=false;
      const W=pop.offsetWidth,max=ul.clientWidth-W;let x=Math.max(0,Math.min(li.offsetLeft,max));
      const top=li.offsetTop+li.offsetHeight+12;pop.style.left=x+'px';pop.style.top=top+'px';wrap.style.minHeight=(top+pop.offsetHeight+10)+'px';pop.style.setProperty('--ox',Math.max(10,li.offsetLeft+li.offsetWidth/2-x)+'px')}
    ul.addEventListener('click',e=>{const b=e.target.closest('.bub-b');if(!b)return;const li=b.parentElement;
      if(open===li){close();return}close();open=li;li.classList.add('on');b.setAttribute('aria-expanded','true');show(li)});
    pop.addEventListener('click',e=>{if(e.target.closest('a'))close()});
    document.addEventListener('click',e=>{if(open&&!e.target.closest('.bubbles,.bubpop'))close()});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&open){const b=open.querySelector('button');close();b.focus()}});
    addEventListener('resize',close)})();
  /* ---- nav follows the slide in view ---- */
  var nav=$('#nav'),navLinks=$('#navlinks'),links=$$('a',navLinks),secs=$$('main > section');
  var wasScrolled=false;function navScroll(){var sc=(window.scrollY||0)>60;if(sc===wasScrolled)return;wasScrolled=sc;nav.classList.toggle('scrolled',sc);setTimeout(function(){centerLink(navLinks.querySelector('a.on'))},480)}
  navScroll();addEventListener('scroll',navScroll,{passive:true});
  function centerLink(a){if(!a)return;var w=navLinks;w.scrollTo({left:a.offsetLeft-10,behavior:'smooth'})}
  function navH(){document.documentElement.style.setProperty('--nav-h',Math.ceil(nav.getBoundingClientRect().height+8)+'px')}
  navH();addEventListener('resize',navH);addEventListener('load',navH);
  var byId={};links.forEach(function(a){byId[a.getAttribute('href').slice(1)]=a});
  var currentId='';
  function setActive(sec){
    if(!sec||sec.id===currentId)return;
    currentId=sec.id;
    var dark=sec.classList.contains('s-ink');
    var bg=getComputedStyle(sec).backgroundColor;
    nav.style.setProperty('--nav-bg',dark?'#1f1d3a':'color-mix(in srgb, '+bg+' 55%, #ffffff)');
    nav.style.setProperty('--nav-fg',dark?'#f8f6fd':'#1f1d3a');
    nav.style.setProperty('--nav-line',dark?'#f8f6fd':'#1f1d3a');
    links.forEach(function(a){a.classList.remove('on');a.removeAttribute('aria-current')});
    var a=byId[sec.id];
    if(a){
      a.classList.add('on');a.setAttribute('aria-current','true');
      if(navLinks.scrollWidth>navLinks.clientWidth){
        navLinks.scrollTo({left:a.offsetLeft-10,behavior:reduce?'auto':'smooth'});
      }
    }
  }
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){if(e.isIntersecting)setActive(e.target)});
    },{rootMargin:'-45% 0px -50% 0px'});
    secs.forEach(function(s){io.observe(s)});
  }
  setActive(secs[0]);
  var ticking=false;
  function progress(){
    var h=document.documentElement.scrollHeight-window.innerHeight;
    nav.style.setProperty('--p',h>0?Math.min(1,Math.max(0,window.scrollY/h)).toFixed(4):0);
    ticking=false;
  }
  window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(progress)}},{passive:true});
  progress();

  /* ---- ID card: tilt + flip ---- */
  var card=$('#card'),wrap=$('#cardWrap'),tilt=$('#tilt'),flipper=$('#flipper'),hang=$('#hang'),btn=$('#flipBtn');
  var tx=0,ty=0,cx=0,cy=0,raf=0,flipped=false;
  function paint(){
    cx+=(tx-cx)*.13;cy+=(ty-cy)*.13;
    tilt.style.setProperty('--rx',cx.toFixed(2)+'deg');
    tilt.style.setProperty('--ry',cy.toFixed(2)+'deg');
    if(Math.abs(tx-cx)>.02||Math.abs(ty-cy)>.02)raf=requestAnimationFrame(paint);else raf=0;
  }
  function kick(){if(!raf)raf=requestAnimationFrame(paint)}
  function aim(e){
    var r=card.getBoundingClientRect();
    var px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
    px=Math.max(-.2,Math.min(1.2,px));py=Math.max(-.2,Math.min(1.2,py));
    ty=(px-.5)*26;tx=-(py-.5)*20;
    $$('.sheen',card).forEach(function(s){
      s.style.setProperty('--mx',((flipped?1-px:px)*100)+'%');
      s.style.setProperty('--my',(py*100)+'%');
      s.style.setProperty('--sx',(px*100)+'%');
    });
  }
  if(!reduce){
    wrap.addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;aim(e);kick()});
    wrap.addEventListener('pointerleave',function(){tx=0;ty=0;kick()});
  }
  function setFlip(v){
    flipped=v;
    flipper.style.setProperty('--flip',v?'180deg':'0deg');
    card.setAttribute('aria-pressed',v?'true':'false');
    btn.textContent=v?'Flip it back':'Flip the card';
    hang.classList.remove('nudge');void hang.offsetWidth;hang.classList.add('nudge');
  }
  card.addEventListener('click',function(){setFlip(!flipped)});
  card.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();setFlip(!flipped)}});
  btn.addEventListener('click',function(){setFlip(!flipped)});

  /* ---- UNO: the last two cards ---- */
  var pile=$('#unoPile'),count=$('#unoCount'),stack=[],hand=[],oppCard=0,over=false,busyU=false;
  var cols=['r','y','g','b'];
  function sum(){return stack.reduce(function(a,b){return a+b},0)}
  function say(t){count.textContent=t}
  function drawPile(){
    pile.innerHTML=stack.map(function(n,i){
      var c=cols[i%4];
      var st='style="--i:'+i+';--rot:'+(((i*37)%13)-6)+'deg'+(n===4?'':';--c:var(--uno-'+c+')')+'"';
      return '<div class="ucard '+(n===4?'w':(c==='y'?'y':''))+'" '+st+'>+'+n+'</div>';
    }).join('');
    $$('[data-add]').forEach(function(b){b.disabled=over||busyU||hand.indexOf(+b.dataset.add)<0});
    $('#unoReset').textContent=over?'Try again':'Pass';
    $('#unoReset').disabled=busyU;
  }
  function newUno(){
    stack=[2];hand=[2,4];oppCard=Math.random()<.5?2:4;over=false;busyU=false;
    say('They played +2 on you. You have two cards left. Stack one, or pass and draw 2.');drawPile();
  }
  function playUno(n){
    if(over||busyU||hand.indexOf(n)<0)return;
    hand.splice(hand.indexOf(n),1);stack.push(n);
    if(!hand.length){over=true;say('Out of cards. They draw '+sum()+'. You win.');drawPile();return}
    busyU=true;say('You stacked +'+n+'. Waiting on them...');drawPile();
    setTimeout(function(){
      busyU=false;
      if(oppCard){var o=oppCard;oppCard=0;stack.push(o);say('They stacked +'+o+'. Draw '+sum()+', or stack your last card.')}
      else{var t=sum();stack=[];say('They have nothing to stack and draw '+t+'. Play your last card to go out.')}
      drawPile();
    },800);
  }
  $$('[data-add]').forEach(function(b){b.addEventListener('click',function(){playUno(+b.dataset.add)})});
  $('#unoReset').addEventListener('click',function(){
    if(over){newUno();return}
    var t=sum();over=true;say('You passed and drew '+t+', so you hold '+(hand.length+t)+' cards now. Not this time.');drawPile();
  });
  newUno();
})();
