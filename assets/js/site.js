(function(){
  var FILMS = window.FILMS || [];
  var $ = function(s, r){ return (r||document).querySelector(s); };
  var $$ = function(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
  function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c];}); }
  function meta(f){ return [f.format, f.status].filter(Boolean).join(" · ") || "Coming soon"; }
  function bySlug(s){ for(var i=0;i<FILMS.length;i++) if(FILMS[i].slug===s) return FILMS[i]; return null; }
  function posterHTML(f, eager){
    if(f.poster) return '<img src="'+esc(f.poster)+'" alt="'+esc(f.title)+' poster" width="800" height="1200"'+(eager?'':' loading="lazy"')+'>';
    return '<div class="type-poster" aria-hidden="true"><small>Kalyna Film</small><b>'+esc(f.title)+'</b><small>'+esc(f.format||"")+'</small></div>';
  }
  function card(f){
    return '<a class="card rv" href="/films/'+esc(f.slug)+'" data-kinds="'+esc((f.kinds||[]).join(" "))+'">'+
      '<div class="pic">'+posterHTML(f)+'</div>'+
      '<div class="meta">'+esc(meta(f))+'</div><h3>'+esc(f.title)+'</h3></a>';
  }

  /* header */
  var hdr = $(".hdr");
  function onScroll(){ if(hdr) hdr.classList.toggle("solid", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, {passive:true}); onScroll();
  var burger = $(".burger");
  if(burger) burger.addEventListener("click", function(){
    var open = document.body.classList.toggle("menu-open");
    burger.setAttribute("aria-expanded", open ? "true" : "false");
  });

  /* featured film */
  $$("[data-feature]").forEach(function(el){
    var f = FILMS.filter(function(x){ return x.featured; })[0] || FILMS[0];
    if(!f) return;
    el.innerHTML =
      '<div class="bd" style="background-image:url('+esc(f.backdrop)+')"></div>'+
      '<div><div class="eyebrow">'+esc(meta(f))+'</div>'+
      '<h3 class="display">'+esc(f.title)+'</h3>'+
      (f.logline?'<p>'+esc(f.logline)+'</p>':'')+
      '<a class="btn btn-red" href="/films/'+esc(f.slug)+'">Discover the film <span class="arrow">↗</span></a></div>'+
      '<div class="pst">'+posterHTML(f)+'</div>';
  });

  /* film grids */
  $$("[data-films]").forEach(function(el){
    var mode = el.getAttribute("data-films");
    var list = FILMS.filter(function(f){
      if(mode === "home") return f.home && !f.featured;
      if(mode === "related") return f.slug !== el.getAttribute("data-exclude");
      return true;
    });
    if(mode === "related") list = list.slice(0, 4);
    el.innerHTML = list.map(card).join("");
  });

  /* filters */
  $$("[data-filter-for]").forEach(function(bar){
    var grid = document.getElementById(bar.getAttribute("data-filter-for"));
    bar.addEventListener("click", function(e){
      var b = e.target.closest("button"); if(!b || !grid) return;
      $$("button", bar).forEach(function(x){ x.setAttribute("aria-pressed", x===b ? "true" : "false"); });
      var k = b.getAttribute("data-kind");
      $$(".card", grid).forEach(function(c){
        var kinds = (c.getAttribute("data-kinds")||"").split(" ");
        c.hidden = !(k === "all" || kinds.indexOf(k) > -1);
        if(!c.hidden) c.classList.add("in");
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
      fp.innerHTML = '<section class="phead"><div class="wrap"><div class="eyebrow">Films</div><h1 class="display">Not found.</h1><p class="lead">This project is not on our slate. <a class="link" href="/films">See all films</a>.</p></div></section>';
    } else {
      document.title = f.title + " — Kalyna Film";
      var d = $('meta[name="description"]'); if(d && f.logline) d.setAttribute("content", f.logline);
      var i = FILMS.indexOf(f), prev = FILMS[(i-1+FILMS.length)%FILMS.length], next = FILMS[(i+1)%FILMS.length];
      var facts = [["Format", f.format], ["Status", f.status], ["Running time", f.runtime], ["Episodes", f.episodes]]
        .concat((f.credits||[]).map(function(c){ return [c.role, c.name]; }))
        .filter(function(x){ return x[1]; });
      if(!(f.credits||[]).length) facts.push(["Production", "Kalyna Film"]);
      var html =
        '<section class="fhero">'+(f.backdrop?'<div class="bd" style="background-image:url('+esc(f.backdrop)+')"></div>':'')+
        '<div class="wrap"><div>'+
          '<div class="crumb"><a href="/films">Films</a> <span class="red">/</span> '+esc(f.title)+'</div>'+
          '<h1 class="display">'+esc(f.title)+'</h1>'+
          (f.logline?'<p class="log">'+esc(f.logline)+'</p>':(f.tagline?'<p class="log">'+esc(f.tagline)+'.</p>':'<p class="log">Details coming soon.</p>'))+
          '<div class="hero-actions" style="display:flex;flex-wrap:wrap;gap:12px 22px;align-items:center">'+
            '<a class="btn btn-red" href="/industry?project='+esc(f.slug)+'">Request screener access <span class="arrow">↗</span></a>'+
            '<a class="btn btn-text" href="/films">All films</a></div>'+
        '</div><div class="pst">'+posterHTML(f, true)+'</div></div></section>'+
        '<section class="sec" style="padding-top:0"><div class="wrap"><dl class="facts">'+
          facts.map(function(x){ return '<div><dt>'+esc(x[0])+'</dt><dd>'+esc(x[1])+'</dd></div>'; }).join("")+
        '</dl></div></section>';
      if((f.synopsis||[]).length) html +=
        '<section class="sec" style="padding-top:0"><div class="wrap syn"><h2 class="display rv">The story</h2><div class="txt rv d1">'+
        f.synopsis.map(function(p){ return '<p>'+esc(p)+'</p>'; }).join("")+'</div></div></section>';
      if((f.stills||[]).length) html +=
        '<section class="sec" style="padding-top:0"><div class="wrap"><div class="sec-head"><h2 class="display">Stills</h2></div><div class="stills">'+
        f.stills.map(function(s, n){ return '<figure class="rv"><img src="'+esc(s)+'" alt="'+esc(f.title)+', still '+(n+1)+'" loading="lazy"></figure>'; }).join("")+
        '</div></div></section>';
      html += '<section class="sec" style="padding-top:0"><div class="wrap"><div class="pn">'+
        '<a href="/films/'+esc(prev.slug)+'"><small>Previous</small><b>'+esc(prev.title)+'</b></a>'+
        '<a href="/films/'+esc(next.slug)+'"><small>Next</small><b>'+esc(next.title)+'</b></a></div></div></section>';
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
    var io = new IntersectionObserver(function(es){ es.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add("in"); io.unobserve(x.target); } }); }, {rootMargin:"0px 0px -8% 0px"});
    els.forEach(function(el){ io.observe(el); });
  } else els.forEach(function(el){ el.classList.add("in"); });

  $$("[data-year]").forEach(function(el){ el.textContent = new Date().getFullYear(); });
})();
