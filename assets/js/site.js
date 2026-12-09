(function(){
  var FILMS = window.FILMS || [];
  var $ = function(s, r){ return (r||document).querySelector(s); };
  var $$ = function(s, r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };
  function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c];}); }
  function meta(f){ return [f.format, f.status].filter(Boolean).join(" — ") || "Coming soon"; }
  function kind(f){
    var k = f.kinds || [];
    if(k.indexOf("documentary") > -1 && k.indexOf("series") > -1) return "Documentary series";
    if(k.indexOf("series") > -1) return "Series";
    if(k.indexOf("documentary") > -1) return "Documentary";
    if(k.indexOf("scripted") > -1) return "Scripted";
    return "Coming soon";
  }
  function bySlug(s){ for(var i=0;i<FILMS.length;i++) if(FILMS[i].slug===s) return FILMS[i]; return null; }
  function art(f, small){ return f.art ? "/assets/img/keyart/"+f.art+(small?"-s":"")+".jpg" : ""; }
  var PHONE = window.matchMedia && window.matchMedia("(max-width: 900px) and (orientation: portrait)").matches;
  var STILL = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* loops come in three cuts: full (wide), -s (small wide, for tiles), -m (portrait, for phones) */
  function vid(f, cut){ return f.video ? "/assets/video/films/"+f.video+(cut?"-"+cut:"")+".mp4" : ""; }

  /* header */
  var hdr = $(".hdr"), lastY = window.scrollY, mb = $(".menu-btn");
  function onScroll(){
    if(!hdr) return;
    var y = window.scrollY;
    var under = document.elementsFromPoint(window.innerWidth / 2, 26).filter(function(e){ return !hdr.contains(e) && !e.closest(".mmenu"); })[0];
    var sec = under && under.closest(".light, .dark, .redband, .slide, .hero");
    hdr.classList.toggle("on-light", !!(sec && sec.classList.contains("light")));
    if(y < 80 || document.body.classList.contains("menu-open")) hdr.classList.remove("hide");
    else if(y > lastY + 2) hdr.classList.add("hide");
    else if(y < lastY - 2) hdr.classList.remove("hide");
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, {passive:true}); onScroll();
  if(mb) mb.addEventListener("click", function(){
    var open = document.body.classList.toggle("menu-open");
    mb.textContent = open ? "Close" : "Menu";
    mb.setAttribute("aria-expanded", open ? "true" : "false");
  });

  /* titles as wide as the screen */
  var probe;
  function width(s){
    if(!probe){ probe = document.createElement("span"); probe.className = "fit"; probe.style.cssText = "position:absolute;left:-9999px;top:0;visibility:hidden;font-size:100px;margin:0;padding:0;display:inline-block"; document.body.appendChild(probe); }
    probe.textContent = s; return probe.getBoundingClientRect().width;
  }
  function fitAll(){
    $$(".fit[data-fit]").forEach(function(el){
      var text = el.getAttribute("data-fit"), W = el.clientWidth; if(!W) return;
      var host = el.closest(".slide") || el.parentNode;
      var maxH = (host.clientHeight || window.innerHeight) * parseFloat(el.getAttribute("data-h") || ".5");
      var w = text.split(" "), best = null, i, j;
      function consider(lines){
        var widest = Math.max.apply(null, lines.map(width));
        var size = W / widest * 100;
        if(lines.length * size * .84 > maxH) size = maxH / (lines.length * .84);
        if(!best || size > best.size + .5) best = {size:size, lines:lines};
      }
      consider([text]);
      for(i=1;i<w.length;i++) consider([w.slice(0,i).join(" "), w.slice(i).join(" ")]);
      for(i=1;i<w.length-1;i++) for(j=i+1;j<w.length;j++) consider([w.slice(0,i).join(" "), w.slice(i,j).join(" "), w.slice(j).join(" ")]);
      el.style.fontSize = best.size.toFixed(1) + "px";
      el.innerHTML = best.lines.map(function(l){ return "<span>"+esc(l)+"</span>"; }).join("");
    });
  }
  function slide(f, opts){
    opts = opts || {};
    var tag = opts.link === false ? "section" : "a", href = opts.link === false ? "" : ' href="/films/'+esc(f.slug)+'"';
    return '<'+tag+' class="slide'+(f.art?'':' plain')+(opts.short?' short':'')+'"'+href+'>'+
      (f.art ? '<img src="'+art(f)+'" alt=""'+(opts.eager?'':' loading="lazy"')+'>' : '')+
      (f.video ? '<video muted loop playsinline preload="none" aria-hidden="true" data-v="'+vid(f, PHONE ? "m" : "")+'"></video>' : '')+
      '<div class="in"><div class="meta"><span class="cap">'+esc(opts.label || meta(f))+'</span>'+
      (opts.button ? '<span class="ob">'+esc(opts.button)+' →</span>' : '')+'</div>'+
      '<'+(opts.h1?'h1':'div')+' class="fit" data-fit="'+esc(f.title)+'" data-h="'+(opts.short?'.46':'.5')+'">'+esc(f.title)+'</'+(opts.h1?'h1':'div')+'></div></'+tag+'>';
  }
  function tile(f){
    return '<a class="tile" href="/films/'+esc(f.slug)+'" data-kinds="'+esc((f.kinds||[]).join(" "))+'"'+(f.video?' data-v="'+vid(f, "s")+'"':'')+'><div class="pic">'+
      (f.art ? '<img src="'+art(f, true)+'" alt="'+esc(f.title)+'" loading="lazy">' : '<b>'+esc(f.title)+'</b>')+'</div>'+
      '<div class="row"><span>'+esc(f.title)+'</span><span class="s mute">'+esc(kind(f))+'</span></div></a>';
  }

  /* home */
  $$("[data-slides]").forEach(function(el){
    el.innerHTML = FILMS.filter(function(f){ return f.feature; }).map(function(f){ return slide(f, {button:"View film"}); }).join("");
  });
  $$("[data-grid]").forEach(function(el){ el.innerHTML = FILMS.map(tile).join(""); });

  /* films page */
  var fl = $("[data-flist]");
  if(fl){
    var arts = $(".farts", fl), rows = $(".rowsf", fl);
    arts.innerHTML = FILMS.map(function(f){ return f.art ? '<img alt="" data-src="'+art(f)+'">' : '<i></i>'; }).join("");
    rows.innerHTML = FILMS.map(function(f){
      return '<a class="frow" href="/films/'+esc(f.slug)+'" data-kinds="'+esc((f.kinds||[]).join(" "))+'"><span>'+esc(f.title)+'</span><small>'+esc(kind(f))+'</small></a>';
    }).join("");
    $(".ftiles", fl).innerHTML = FILMS.map(tile).join("");
    var artEls = $$(".farts > *", fl), fv = document.createElement("video"), ft;
    fv.muted = true; fv.loop = true; fv.playsInline = true; fv.setAttribute("playsinline", ""); fv.className = "fv";
    arts.appendChild(fv);
    /* once the teaser is running the still steps aside, so the two never show at once */
    fv.addEventListener("playing", function(){ fv.classList.add("on"); artEls.forEach(function(a){ a.classList.remove("on"); }); });
    function stopFv(){ clearTimeout(ft); fv.classList.remove("on"); fv.pause(); }
    $$(".frow", rows).forEach(function(r, i){
      r.addEventListener("mouseenter", function(){
        artEls.forEach(function(a, k){
          if(k === i && a.tagName === "IMG" && !a.getAttribute("src")) a.setAttribute("src", a.getAttribute("data-src"));
          a.classList.toggle("on", k === i);
        });
        stopFv();
        var src = vid(FILMS[i], "");
        if(src && !STILL) ft = setTimeout(function(){ fv.src = src; var p = fv.play(); if(p && p.catch) p.catch(function(){}); }, 320);
      });
    });
    rows.addEventListener("mouseleave", function(){ artEls.forEach(function(a){ a.classList.remove("on"); }); stopFv(); });
    $(".filt", fl).addEventListener("click", function(e){
      var b = e.target.closest("button"); if(!b) return;
      $$("button", this).forEach(function(x){ x.setAttribute("aria-pressed", x===b ? "true" : "false"); });
      var k = b.getAttribute("data-kind");
      $$(".frow, .tile", fl).forEach(function(c){
        c.hidden = !(k === "all" || (c.getAttribute("data-kinds")||"").split(" ").indexOf(k) > -1);
      });
    });
  }

  /* film page */
  var fp = $("[data-film-page]");
  if(fp){
    var m = location.pathname.match(/\/films\/([a-z0-9-]+)/);
    var slug = m ? m[1] : (new URLSearchParams(location.search).get("f") || "");
    var f = bySlug(slug);
    if(!f){
      fp.innerHTML = '<section class="light sec g phead" style="min-height:70svh"><h1 class="xl">Not on the slate.</h1><p class="m" style="margin-top:20px"><a class="ul" href="/films">All films</a></p></section>';
    } else {
      document.title = f.title + " — Kalyna Film";
      var d = $('meta[name="description"]'); if(d && f.logline) d.setAttribute("content", f.logline);
      var i = FILMS.indexOf(f), next = FILMS[(i+1)%FILMS.length];
      var facts = [["Format", f.format], ["Status", f.status], ["Running time", f.runtime], ["Length", f.episodes]]
        .concat((f.credits||[]).map(function(c){ return [c.role, c.name]; }))
        .concat([["Production", "Kalyna Film"]])
        .filter(function(x){ return x[1]; });
      var lead = f.logline || (f.tagline ? f.tagline + "." : "Details coming soon.");
      fp.innerHTML = slide(f, {link:false, eager:true, h1:true}) +
        '<section class="light sec g"><div class="finfo'+(f.poster ? '' : ' nop')+'">'+
          (f.poster ? '<div class="poster"><img src="'+esc(f.poster)+'" alt="'+esc(f.title)+' poster" width="800" height="1200"></div>' : '')+
          '<div class="syn"><p class="l">'+esc(lead)+'</p>'+
            (f.synopsis||[]).map(function(p){ return '<p class="m">'+esc(p)+'</p>'; }).join("")+
            '<div class="acts"><a class="ob fill" href="/industry?project='+esc(f.slug)+'">Request a screener →</a><a class="ob" href="/films">All films</a></div></div>'+
          '<dl class="facts">'+facts.map(function(x){ return '<div><dt class="cap mute">'+esc(x[0])+'</dt><dd class="m">'+esc(x[1])+'</dd></div>'; }).join("")+'</dl>'+
        '</div>'+
        ((f.stills||[]).length ? '<div class="stills">'+f.stills.map(function(s, n){ return '<img src="'+esc(s)+'" alt="'+esc(f.title)+', still '+(n+1)+'" loading="lazy">'; }).join("")+'</div>' : '')+
        '</section>'+ slide(next, {short:true, label:"Next film"});
    }
  }

  /* archive licensing form */
  var af = $("#archive-form");
  if(af){
    af.addEventListener("submit", function(e){
      e.preventDefault();
      var v = function(n){ return (af.elements[n] && af.elements[n].value || "").trim(); };
      var body = "Name: "+v("name")+"\nCompany: "+v("company")+"\nEmail: "+v("email")+"\nCollection: "+(v("collection")||"Not specified")+"\n\n"+v("message");
      location.href = "mailto:kf@kalynafilm.com?subject="+encodeURIComponent("Archive licensing enquiry: "+(v("company")||v("name")))+"&body="+encodeURIComponent(body);
      var ok = $("#archive-ok"); if(ok) ok.hidden = false;
    });
  }

  /* industry form */
  var form = $("#access-form");
  if(form){
    var box = $("#projects", form);
    box.innerHTML = FILMS.map(function(f){
      return '<label><input type="checkbox" name="project" value="'+esc(f.title)+'" data-slug="'+esc(f.slug)+'"> '+esc(f.title)+'</label>';
    }).join("") + '<label><input type="checkbox" name="project" value="Other" data-slug="other"> Other</label>';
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
    document.addEventListener("keydown", function(e){ if(e.key === "Escape") close(); });
  }

  /* film loops: load and play only while the slide is on screen */
  var loops = $$(".slide video[data-v]");
  if(loops.length && !STILL && "IntersectionObserver" in window){
    var vo = new IntersectionObserver(function(es){ es.forEach(function(x){
      var v = x.target;
      if(x.isIntersecting){
        if(!v.getAttribute("src")) v.setAttribute("src", v.getAttribute("data-v"));
        var p = v.play(); if(p && p.catch) p.catch(function(){});
      } else v.pause();
    }); }, {threshold:.3});
    loops.forEach(function(v){
      v.addEventListener("playing", function(){ v.classList.add("on"); });
      vo.observe(v);
    });
  }

  /* grid tiles: the loop plays under the cursor */
  if(!STILL && window.matchMedia && window.matchMedia("(hover: hover)").matches){
    $$(".tile[data-v]").forEach(function(t){
      var v = null;
      t.addEventListener("mouseenter", function(){
        if(!v){
          v = document.createElement("video"); v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute("playsinline", "");
          v.addEventListener("playing", function(){ v.classList.add("on"); });
          v.src = t.getAttribute("data-v"); $(".pic", t).appendChild(v);
        }
        var p = v.play(); if(p && p.catch) p.catch(function(){});
      });
      t.addEventListener("mouseleave", function(){ if(v){ v.pause(); v.classList.remove("on"); } });
    });
  }

  /* fit after the font is in, and on resize */
  fitAll();
  if(document.fonts && document.fonts.load) document.fonts.load('500 100px "Inter Tight"').then(fitAll).catch(function(){});
  window.addEventListener("load", fitAll);
  var rt; window.addEventListener("resize", function(){ clearTimeout(rt); rt = setTimeout(fitAll, 120); });

  $$("[data-year]").forEach(function(el){ el.textContent = new Date().getFullYear(); });
})();
