// Margaret's four optional memories share a single plate. The coordinates
// refer to assets/novel/m00.webp and scale together with the illustration.
(() => {
  "use strict";
  const outlines = {
    medicine: "204,435 222,429 264,430 279,435 274,469 288,473 286,484 277,489 277,526 303,545 316,563 319,577 315,795 306,806 284,814 235,818 191,813 169,806 164,794 164,574 169,555 183,541 206,528 206,487 197,482 197,472 207,468",
    bread: "571,730 578,718 594,711 652,699 692,686 717,685 746,693 749,702 769,715 771,743 757,751 702,763 615,780 601,775 597,767 578,760",
    window: "7,0 207,0 234,114 279,220 333,386 265,403 62,431 2,450",
    stone: "1333,725 1336,707 1355,691 1377,682 1408,677 1444,681 1473,690 1493,704 1506,722 1508,740 1498,755 1481,766 1458,771 1424,771 1385,764 1351,754 1339,744"
  };
  function open(stage, items, seen, select) {
    const host=document.createElement("section");
    host.className="lo-view mh-room lo-hint";
    host.tabIndex=-1;
    host.setAttribute("role","dialog");
    host.setAttribute("aria-modal","true");
    host.setAttribute("aria-label","Look around Mother’s bedroom");
    const hidden=[...stage.children].filter(el=>!el.inert);
    hidden.forEach(el=>el.inert=true);
    host.innerHTML=`
      <div class="mh-frame">
        <svg class="lo-paths" viewBox="0 0 1672 941" preserveAspectRatio="none"></svg>
        <button type="button" class="mh-dixon" data-object="dixon" aria-label="Speak to Dixon">
          <img src="assets/cast/dixon-v6.webp" alt="">
          <span>Dixon</span>
        </button>
      </div>
      <div class="lo-tools">
        <button type="button" data-action="back">Previous line</button>
        <button type="button" class="lo-reveal" data-action="show" aria-pressed="false">Show objects</button>
      </div>
      <div class="mh-guidance">
        <button type="button" class="mh-continue" data-action="dixon">Speak to Dixon</button>
        <div class="mh-list" hidden></div>
      </div>`;
    const q=selector=>host.querySelector(selector);
    const svg=q("svg"), list=q(".mh-list"), reveal=q(".lo-reveal");
    const available=items.filter(item=>!seen.includes(item.inspect));
    for (const item of available) {
      const shape=document.createElementNS("http://www.w3.org/2000/svg","polygon");
      shape.setAttribute("points",outlines[item.inspect]);
      shape.setAttribute("tabindex","0");
      shape.setAttribute("role","button");
      shape.setAttribute("aria-label",item.label);
      shape.dataset.object=item.inspect;
      svg.append(shape);
      // An alternative hit target for the smaller illustrated objects on a phone.
      const button=document.createElement("button");
      button.type="button";
      button.dataset.action=item.inspect;
      button.textContent=item.label;
      list.append(button);
    }
    if(!available.length) reveal.hidden=true;
    const timeout=setTimeout(()=>host.classList.remove("lo-hint"),2100);
    function destroy(){
      clearTimeout(timeout);
      host.remove();
      hidden.forEach(el=>el.inert=false);
    }
    function finish(action){
      destroy();
      select(action);
    }
    host.addEventListener("click",event=>{
      event.stopPropagation();
      const target=event.target.closest("[data-action],[data-object]");
      if(!target)return;
      if(target===reveal) {
        const showing=host.classList.toggle("lo-all");
        host.classList.remove("lo-hint");
        list.hidden=!showing;
        reveal.setAttribute("aria-pressed",String(showing));
        reveal.textContent=showing?"Hide objects":"Show objects";
        return;
      }
      finish(target.dataset.object || target.dataset.action);
    });
    host.addEventListener("keydown",event=>{
      event.stopPropagation();
      if(event.key==="Tab"){
        const nodes=[...host.querySelectorAll("button,[role=button]")].filter(el=>el.getClientRects().length);
        const i=nodes.indexOf(document.activeElement);
        event.preventDefault();
        nodes[(i+(event.shiftKey?(i<0?0:-1):1)+nodes.length)%nodes.length].focus({preventScroll:true});
      }
      if(event.repeat)return;
      if(event.key==="Escape" || event.key==="ArrowLeft") {
        event.preventDefault();
        return finish("back");
      }
      if((event.key==="Enter" || event.key===" ") && event.target.matches("polygon")){
        event.preventDefault();
        finish(event.target.dataset.object);
      }
    });
    window.GATES_PORTRAITS.hint(q(".mh-frame"),()=>finish("dixon"),"Speak to Dixon",86,43);
    stage.append(host);
    host.focus({preventScroll:true});
    return destroy;
  }
  window.GATES_BEDSIDE={open};
})();
