(function(){
  var FILMS = window.FILMS || [];
  var $ = function(s, r){ return (r||document).querySelector(s); };
  var $$ = function(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
  function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c];}); }
  function meta(f){ return [f.format, f.status].filter(Boolean).join(" · ") || "Coming soon"; }
  function bySlug(s){ for(var i=0;i<FILMS.length;i++) if(FILMS[i].slug===s) return FILMS[i]; return null; }
  function pad(n){ return (n<10?"0":"")+n; }
  function art(f, small){ return f.art ? "/assets/img/keyart/"+f.art+(small?"-s":"")+".jpg" : ""; }
  function plate(f){ return '<div class="plate" aria-hidden="true"><span>'+esc(f.title)+'</span></div>'; }
  function bill(f){
    var parts = [["Kalyna Film presents", f.format || "A new project"]];
    if(f.status) parts.push(["Status", f.status]);
    if(f.runtime) parts.push(["Running time", f.runtime]);
    if(f.episodes) parts.push(["Length", f.episodes]);
    (f.credits||[]).forEach(function(c){ parts.push([c.role, c.name]); });
    return parts.map(function(p){ return '<span><small>'+esc(p[0])+'</small>'+esc(p[1])+'</span>'; }).join(" ");
  }

  /* header */
  var hdr = $(".hdr"), lastY = window.scrollY;
  function onScroll(){
    if(!hdr) return;
    var y = window.scrollY, down = y > lastY + 2, up = y < lastY - 2;
    hdr.classList.toggle("solid", y > 60);
    if(y < 120 || document.body.classList.contains("menu-open")) hdr.classList.remove("hide");
    else if(down) hdr.classList.add("hide");
    else if(up) hdr.classList.remove("hide");
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, {passive:true}); onScroll();
  var burger = $(".burger");
  if(burger) burger.addEventListener("click", function(){
    var open = document.body.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });

  /* hero timecode */
  var tc = $("#tc"), hv = $(".hero video");
  if(tc && hv){
    (function tick(){
      var t = hv.currentTime || 0, s = Math.floor(t), fr = Math.floor((t - s) * 25);
      tc.textContent = "00:" + pad(Math.floor(s/60)) + ":" + pad(s%60) + ":" + pad(fr);
      requestAnimationFrame(tick);
    })();
  }

  /* slate index */
  var slate = $("[data-slate]");
  if(slate){
    var list = FILMS.filter(function(f){ return f.home; });
    var N = list.length, active = -1, hovering = false;
    slate.style.height = "calc(100vh + " + (N * 42) + "vh)";
    var arts = $(".arts", slate), idx = $(".idx", slate), now = $(".now", slate), cnt = $(".count b", slate);
    arts.innerHTML = list.map(function(f, i){
      return f.art ? '<img alt="" data-src="'+art(f)+'"'+(i===0?' src="'+art(f)+'"':'')+'>' : plate(f);
    }).join("");
    idx.innerHTML = list.map(function(f, i){
      return '<li><a href="/films/'+esc(f.slug)+'"><span class="n">'+pad(i+1)+'</span><span>'+esc(f.title)+'</span></a></li>';
    }).join("");
    $(".total", slate).textContent = pad(N);
    var artEls = $$(".arts > *", slate), items = $$("li", idx);
    function load(i){ var el = artEls[i]; if(el && el.tagName === "IMG" && !el.getAttribute("src")) el.setAttribute("src", el.getAttribute("data-src")); }
    function setActive(i){
      if(i === active || i < 0 || i >= N) return;
      active = i; load(i); load(i+1);
      artEls.forEach(function(el, k){ el.classList.toggle("on", k === i); });
      items.forEach(function(el, k){ el.classList.toggle("on", k === i); });
      var f = list[i];
      cnt.textContent = pad(i+1);
      now.innerHTML = '<div class="bill">'+bill(f)+'</div>'+
        '<p class="log">'+esc(f.logline || (f.tagline ? f.tagline + "." : "Details coming soon."))+'</p>'+
        '<a class="tlink" href="/films/'+esc(f.slug)+'">Discover the film <span class="arrow">↗</span></a>';
    }
    function fromScroll(){
      var r = slate.getBoundingClientRect(), span = r.height - window.innerHeight;
      var p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      return Math.min(N-1, Math.floor(p * N));
    }
    window.addEventListener("scroll", function(){ if(!hovering) setActive(fromScroll()); }, {passive:true});
    items.forEach(function(li, i){
      li.addEventListener("mouseenter", function(){ hovering = true; setActive(i); });
      $("a", li).addEventListener("focus", function(){ setActive(i); });
    });
    idx.addEventListener("mouseleave", function(){ hovering = false; setActive(fromScroll()); });
    setActive(fromScroll());

    /* phones: stacked frames */
    var frames = $(".frames-list", slate);
    if(frames) frames.innerHTML = list.map(function(f, i){
      return '<a class="frame" href="/films/'+esc(f.slug)+'"><div class="pic">'+
        (f.art ? '<img src="'+art(f, true)+'" alt="'+esc(f.title)+'" loading="lazy" width="960" height="540">' : plate(f))+'</div>'+
        '<div class="cap"><div class="label"><span class="red">'+pad(i+1)+'</span> &nbsp; '+esc(meta(f))+'</div><h3>'+esc(f.title)+'</h3>'+
        (f.logline ? '<p>'+esc(f.logline)+'</p>' : '')+'</div></a>';
    }).join("");
  }

  /* films page tiles */
  $$("[data-tiles]").forEach(function(el){
    el.innerHTML = FILMS.map(function(f, i){
      return '<a class="tile rv'+(i===0?' wide':'')+'" href="/films/'+esc(f.slug)+'" data-kinds="'+esc((f.kinds||[]).join(" "))+'">'+
        '<div class="pic">'+(f.art ? '<img src="'+art(f, i!==0)+'" alt="'+esc(f.title)+'"'+(i<3?'':' loading="lazy"')+'>' : plate(f))+'</div>'+
        '<div class="cap"><div class="label">'+esc(meta(f))+'</div><h3>'+esc(f.title)+'</h3><span class="go" aria-hidden="true">↗</span></div></a>';
    }).join("");
  });
  $$("[data-filter-for]").forEach(function(bar){
    var grid = document.getElementById(bar.getAttribute("data-filter-for"));
    bar.addEventListener("click", function(e){
      var b = e.target.closest("button"); if(!b || !grid) return;
      $$("button", bar).forEach(function(x){ x.setAttribute("aria-pressed", x===b ? "true" : "false"); });
      var k = b.getAttribute("data-kind"), first = true;
      $$(".tile", grid).forEach(function(c){
        var kinds = (c.getAttribute("data-kinds")||"").split(" ");
        c.hidden = !(k === "all" || kinds.indexOf(k) > -1);
        c.classList.remove("wide");
        if(!c.hidden){ c.classList.add("in"); if(first){ c.classList.add("wide"); first = false; } }
      });
    });
  });

  /* project page */
  var fp = $("[data-film-page]");
  if(fp){
    var m = location.pathname.match(/\/films\/([a-z0-9-]+)/);
    var slug = m ? m[1] : (new URLSearchParams(location.search).get("f") || "");
    var f = bySlug(slug);
    if(!f){
      fp.innerHTML = '<section class="phead"><div class="wrap"><div class="label">Films</div><h1 class="d1">Not on the slate.</h1><p class="lead">This project is not on our slate. <a class="tlink" href="/films">See all films <span class="arrow">↗</span></a></p></div></section>';
    } else {
      document.title = f.title + " — Kalyna Film";
      var d = $('meta[name="description"]'); if(d && f.logline) d.setAttribute("content", f.logline);
      var i = FILMS.indexOf(f), next = FILMS[(i+1)%FILMS.length];
      var rows = [["Format", f.format], ["Status", f.status], ["Running time", f.runtime], ["Length", f.episodes]]
        .concat((f.credits||[]).map(function(c){ return [c.role, c.name]; }))
        .concat([["Production", "Kalyna Film"]])
        .filter(function(x){ return x[1]; });
      var lead = f.logline || (f.tagline ? f.tagline + "." : "Details coming soon.");
      var html =
        '<section class="fhero">'+(f.art ? '<img class="art" src="'+art(f)+'" alt="">' : plate(f))+
        '<div class="in"><div><div class="label"><a href="/films">Films</a> <span class="red">/</span> '+pad(i+1)+'</div>'+
        '<h1 class="d1">'+esc(f.title)+'</h1></div>'+
        '<div class="side"><div class="bill">'+bill(f)+'</div></div></div></section>'+
        '<section class="sec"><div class="wrap fbody">'+
          (f.poster ? '<div class="poster rv"><img src="'+esc(f.poster)+'" alt="'+esc(f.title)+' poster" width="800" height="1200"></div>' : '<div></div>')+
          '<div><p class="log rv">'+esc(lead)+'</p>'+
          ((f.synopsis||[]).length ? '<div class="syn rv">'+f.synopsis.map(function(p){ return '<p>'+esc(p)+'</p>'; }).join("")+'</div>' : '')+
          '<dl class="credits rv">'+rows.map(function(x){ return '<div><dt class="label">'+esc(x[0])+'</dt><dd>'+esc(x[1])+'</dd></div>'; }).join("")+'</dl>'+
          '<div class="acts"><a class="btn" href="/industry?project='+esc(f.slug)+'">Request screener access <span class="arrow">↗</span></a>'+
          '<a class="tlink" href="/films">All films</a></div></div>'+
        '</div></section>';
      if((f.stills||[]).length) html +=
        '<section class="sec tight"><div class="wrap"><div class="sec-head"><div class="label">Stills</div></div><div class="stills">'+
        f.stills.map(function(s, n){ return '<figure class="rv"><img src="'+esc(s)+'" alt="'+esc(f.title)+', still '+(n+1)+'" loading="lazy"></figure>'; }).join("")+
        '</div></div></section>';
      html += '<a class="next" href="/films/'+esc(next.slug)+'">'+(next.art ? '<img src="'+art(next)+'" alt="" loading="lazy">' : plate(next))+
        '<div class="in"><div><div class="label">Next film</div><h2 class="d2">'+esc(next.title)+'</h2></div><span class="go arrow" aria-hidden="true">↗</span></div></a>';
      fp.innerHTML = html;
    }
  }

  /* industry form */
  var form = $("#access-form");
  if(form){
    var box = $("#projects", form);
    box.innerHTML = FILMS.map(function(f){
      return '<label><input type="checkbox" name="project" value="'+esc(f.title)+'" data-slug="'+esc(f.slug)+'"> '+esc(f.title)+'</label>';
    }).join("");
    var want = new URLSearchParams(location.search).get("project");
    if(want) $$("input", box).forEach(function(c){ if(c.getAttribute("data-slug")===want) c.checked = true; });
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var v = function(n){ return (form.elements[n] && form.elements[n].value || "").trim(); };
      var picks = $$("input:checked", box).map(function(c){ return c.value; });
      var body = "Name: "+v("name")+"\nCompany: "+v("company")+"\nRole: "+v("role")+"\nEmail: "+v("email")+
        "\nProjects: "+(picks.join(", ")||"Full slate")+"\n\n"+v("message");
      location.href = "mailto:kf@kalynafilm.com?subject="+encodeURIComponent("Industry access request: "+(v("company")||v("name")))+"&body="+encodeURIComponent(body);
      var ok = $("#access-ok"); if(ok) ok.hidden = false;
    });
  }

  /* showreel */
  var reel = $(".reel");
  if(reel){
    var rv = $("video", reel);
    $$("[data-reel]").forEach(function(b){ b.addEventListener("click", function(e){
      e.preventDefault(); reel.classList.add("open"); if(!rv.src) rv.src = rv.getAttribute("data-src");
      rv.currentTime = 0; var p = rv.play(); if(p && p.catch) p.catch(function(){});
    }); });
    function close(){ reel.classList.remove("open"); rv.pause(); }
    $(".x", reel).addEventListener("click", close);
    reel.addEventListener("click", function(e){ if(e.target === reel) close(); });
    document.addEventListener("keydown", function(e){ if(e.key === "Escape") close(); });
  }

  /* reveal */
  var els = $$(".rv");
  if("IntersectionObserver" in window){
    var io = new IntersectionObserver(function(es){ es.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target); } }); }, {rootMargin:"0px 0px -6% 0px"});
    els.forEach(function(el){ io.observe(el); });
  } else els.forEach(function(el){ el.classList.add("in"); });

  $$("[data-year]").forEach(function(el){ el.textContent = new Date().getFullYear(); });
})();
