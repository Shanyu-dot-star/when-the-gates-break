(function paperPDF(){
  "use strict";
  // A small offline writer for the Latin text of this project. The paper is a
  // single shared image. Rules and text remain vector graphics and text.
  const encoder=new TextEncoder(), bytes=s=>encoder.encode(s);
  const ink=".19 .137 .106",wine=".44 .176 .176",umber=".425 .304 .212",gold=".63 .51 .31";
  const cp={"’":146,"‘":145,"“":147,"”":148,"…":133,"—":151,"–":150,"•":149};
  function literal(line){
    return "("+Array.from(line).map(c=>{
      const n=cp[c]??c.charCodeAt(0);
      if(n>255)return c==="→"?"->":"?";
      return n>126||"\\()".includes(c)?"\\"+n.toString(8).padStart(3,"0"):c;
    }).join("")+")";
  }
  const fixed=v=>v.toFixed(2);
  const size=595, height=842, start=55,end=size-start, width=end-start;
  function make(data){
    const {model:m,sections,roman,message,stamp,paper}=data;
    const page=document.createElement("canvas");page.width=850;page.height=1203;
    const ctx=page.getContext("2d");
    ctx.fillStyle="#eadbbc";ctx.fillRect(0,0,page.width,page.height);
    if(paper?.width)ctx.drawImage(paper,0,0,page.width,page.height);
    const age=ctx.createRadialGradient(425,602,150,425,602,785);
    age.addColorStop(0,"#fff7de21");age.addColorStop(1,"#96652d32");ctx.fillStyle=age;ctx.fillRect(0,0,850,1203);
    const texture=Uint8Array.from(atob(page.toDataURL("image/jpeg",.76).split(",")[1]),c=>c.charCodeAt(0));
    const objects=[null,null,null]; // catalog and page tree are filled last
    const object=s=>objects.push([bytes(s)])-1;
    const stream=(dictionary,data)=>objects.push([bytes(`<< ${dictionary} /Length ${data.length} >>\nstream\n`),data,bytes("\nendstream")])-1;
    const fill=stream("/Type /XObject /Subtype /Image /Width 850 /Height 1203 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode",texture);
    const images={},jpeg=s=>Uint8Array.from(atob(s.split(",")[1]),c=>c.charCodeAt(0));
    for(const [key,img] of Object.entries(data.art||{})){
      if(!img?.width)continue;
      const slice=document.createElement("canvas"),g=slice.getContext("2d");
      slice.width=img.naturalWidth||img.width;slice.height=img.naturalHeight||img.height;
      g.drawImage(page,0,0,slice.width,slice.height);g.globalCompositeOperation="multiply";g.drawImage(img,0,0);
      images[key]=stream(`/Type /XObject /Subtype /Image /Width ${slice.width} /Height ${slice.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode`,jpeg(slice.toDataURL("image/jpeg",.91)));
    }
    const refs=Object.entries(images).map(([n,id])=>"/"+n+" "+id+" 0 R").join(" ");
    const fonts=["Times-Roman","Times-Italic","Times-Bold"].map(f=>object(`<< /Type /Font /Subtype /Type1 /BaseFont /${f} /Encoding /WinAnsiEncoding >>`));
    let out,y,k;
    const pages=[];
    const line=(x,y1,toX,toY,color=gold,weight=.5)=>{out+=`${color} RG ${weight} w ${fixed(x)} ${fixed(height-y1)} m ${fixed(toX)} ${fixed(height-toY)} l S\n`};
    const measure=(pt,font)=>{
      ctx.font=(font===1?"italic ":font===2?"bold ":"")+pt+"px 'Times New Roman', Times, serif";
    };
    function write(text,x,top,pt,font=0,color=ink,align="left",room=width){
      let str=String(text).replace(/\s+/g," ").trim();measure(pt,font);
      const w=ctx.measureText(str).width;
      const span=Math.min(w,room);
      out+=`BT /F${font} ${fixed(pt)} Tf ${color} rg ${fixed(100*span/(w||1))} Tz ${fixed(x-(align==="center"?span/2:align==="right"?span:0))} ${fixed(height-top)} Td ${literal(str)} Tj ET\n`;
    }
    function para(s,pt=14,font=0,color=ink,center=false,margin=0){
      if(!s)return;
      pt*=k;measure(pt,font);
      const rows=[];let row="";
      for(const word of String(s).trim().split(/\s+/)){
        const next=row?row+" "+word:word;
        if(ctx.measureText(next).width>width-2*margin-4 && row){rows.push(row);row=word}
        else row=next;
      }
      if(row)rows.push(row);
      for(const text of rows){
        y+=pt*1.33;
        write(text,center?size/2:start+margin,y,pt,font,color,center?"center":"left",width-margin*2);
      }
      y+=8*k;
    }
    function rubric(s){para(s,16,1,wine)}
    function heading(n,extra=""){
      y+=5*k;
      line(start,y+16*k,start+37,y+16*k);
      line(end-37,y+16*k,end,y+16*k);
      y+=22*k;
      write(roman[n]+".  "+sections[n]+extra,size/2,y,21*k,0,wine,"center",width-94);
      y+=13*k;
    }
    function rule(x,x2,top,mark,axis=false){
      line(x,top,x2,top);
      for(let j=0;j<=10;j++){
        const pos=x+(x2-x)*j/10,h=(j===0||j===10||axis&&j===5)?5:2;
        line(pos,top-h,pos,top+h);
      }
      if(mark!==null){
        const pos=x+(x2-x)*Math.max(0,Math.min(1,mark));
        out+=`${wine} rg ${fixed(pos-2.45)} ${fixed(height-top-2.45)} 4.9 4.9 re f\n`;
      }
    }
    // The section, including all its evidence, is fitted before writing a page.
    // Text is reflowed at each candidate type size, never cropped to a box.
    function add(draw){
      for(let i=0;i<=24;i++){
        k=1.08-i*.025;
        y=68;out=`q 595 0 0 842 0 0 cm /Paper Do Q\n${gold} RG .55 w 26 26 543 790 re S 29 29 537 784 re S\n`;
        write("N & S    /    M I L T O N",start,53,9,2,umber);
        write(stamp,end,53,10,1,umber,"right");
        line(start,62,end,62);
        draw();
        if(y<777)break;
      }
      if(y>=777)throw Error("Unexpected print length");
      line(start,785,end,785);
      write("When the Gates Break",start,801,10,1,umber);
      write(String(pages.length+1),end,801,11,0,wine,"right");
      const body=stream("",bytes(out));
      pages.push(object(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F0 ${fonts[0]} 0 R /F1 ${fonts[1]} 0 R /F2 ${fonts[2]} 0 R >> /XObject << /Paper ${fill} 0 R ${refs} >> >> /Contents ${body} 0 R >>`));
    }
    const v=m.portrait,chapters=window.GATES_CHAPTERS,paths=data.paths||m.lives;
    const insert=(name,cx,w,h)=>{
      if(!images[name])return;
      w*=k;h*=k;
      out+='q '+fixed(w)+' 0 0 '+fixed(h)+' '+fixed(cx-w/2)+' '+fixed(height-y-h)+' cm /'+name+' Do Q\n';
      y+=h+6*k;
    };
    const engraving=(name,w,h)=>insert(name,size/2,w,h);
    add(()=>{
      para("A Record of Your Choices",31,0,ink,true);
      para("An Examination of Conscience",19,1,umber,true);
      heading(0);engraving("emblem",199,106);
      para(v.name,24,1,wine,true);
      para("“"+chapters.motto(m)+"”",15,1,umber,true);
      para("Dear Traveller,",17,1,wine);
      para(chapters.letter(m),15);
      rubric("What you protected");para(v.protection);
    });
    function compass(){
      const cx=size/2,cy=y+122*k,R=86*k;
      const d=["care","justice","survival","duty","solidarity","dignity"].map(id=>m.values.find(v=>v.id===id));
      const pos=(i,f)=>[cx+Math.sin(i*Math.PI/3)*R*f,cy-Math.cos(i*Math.PI/3)*R*f];
      const points=d.map((v,i)=>v.score==null?null:pos(i,v.score/100));
      for(let i=0;i<6;i++){
        const j=(i+1)%6;
        line(cx,cy,...pos(i,1),umber,.45);
        for(let n=1;n<=5;n++)line(...pos(i,n/5),...pos(j,n/5),gold,n===5?.95:.45);
        if(points[i]&&points[j])line(...points[i],...points[j],wine,1.8);
        if(points[i]){
          const [x,py]=points[i];
          out+=wine+' rg '+fixed(x-1.85)+' '+fixed(height-py-1.85)+' 3.7 3.7 re f\n';
        }
        const [x,ty]=pos(i,1.18),align=i%3===0?"center":i<3?"left":"right";
        const [a,b]=d[i].label.split(" & ");
        write(a,x,ty-1,12*k,2,wine,align,118);
        write("& "+b,x,ty+12*k,11*k,1,ink,align,118);
      }
      y+=260*k;
    }
    add(()=>{
      heading(1);para("The Compass of Your Values",18,1,umber,true);compass();
      for(const d of m.values.filter(x=>x.top)){rubric(d.label);para(d.detail)}
      rubric(m.tension.label);para(m.tension.text);
    });
    add(()=>{
      heading(1," · Evidence");
      for(const d of m.values){
        rubric(d.label);
        para(d.score==null?"Insufficient evidence.":d.detail);
        const traces=m.lives.map(l=>{
          const a=l.values.find(v=>v.id===d.id);
          return l.name+"  "+(a?.score==null?"—":a.numerator+" / "+a.denominator);
        });
        para(traces.join("     ·     "),11,1,umber);
      }
      para("Each fraction records the evidence in one life against the weight available on that route. Each life with evidence has an equal voice. A dash marks a value the choices could not reveal.",12,1,umber);
    });
    add(()=>{
      heading(2);
      for(const a of m.axes){
        y+=19*k;
        write(a.left,start,y,13*k,1,wine);write(a.right,end,y,13*k,1,wine,"right");
        rule(start,end,y+12,a.score==null?null:.5+a.score/4,true);
        y+=18;para(a.score==null?"Insufficient evidence.":a.detail);
      }
      rubric("Your Instinct");para(v.summary);
      rubric("Your Strength");para(v.strength);rubric("Your Blind Spot");para(v.blindSpot);
    });
    function comparison(c){if(c){rubric(c.kind+"  ·  "+c.title);para(c.text)}}
    add(()=>{
      heading(3);engraving("gate",230,88);
      for(const l of m.lives){
        rubric(l.name);para(l.text);
        const c=chapters.representative?.(l);
        const lines=chapters.reflections?.[c?.action]||[];
        lines.forEach((s,i)=>para(["What you protected","What you risked","What you overlooked"][i]+" — "+s,12,1));
      }
    });
    const main=chapters.feature(m),others=m.comparisons.filter(c=>c!==main);
    if(others.length)add(()=>{heading(3," · continued");others.forEach(comparison)});
    add(()=>{
      heading(4);engraving("threshold",252,96);
      para(v.contradiction);comparison(main);
      y+=12;line(start,y,end,y);y+=18;
      para("Your First Judgment   ·   "+m.judgment.first,16,1,wine,true);
      para("Your Final Judgment   ·   "+m.judgment.second,16,1,wine,true);
      para(m.judgment.text);y+=13;
    });
    add(()=>{
      heading(5);y+=90;
      para(m.question,25,1,ink,true,26);y+=30;
      line(start+105,y,end-105,y);y+=22;
      para("“"+message+"”",21,1,wine,true,25);
      y+=60;para("Milton, England",21,1,umber,true);
      engraving("seal",72,73);
    });
    for(const l of paths)add(()=>{
      para("Revisit Your Choices",22,0,ink,true);para(l.name,20,1,wine,true);
      l.choices.forEach((c,i)=>{
        y+=12;line(start,y,end,y);y+=5;
        para((i+1)+".  "+(c.question||c.scene),14,1,umber);
        para(c.label,14,2,wine);
        para(c.result,13);para(c.insight,13,1);
        if(c.followup)para("When the strike resumed, you chose “"+c.followup+"”.",13,1,umber);
      });
    });
    objects[1]=[bytes("<< /Type /Catalog /Pages 2 0 R >>")];
    objects[2]=[bytes(`<< /Type /Pages /Count ${pages.length} /Kids [${pages.map(id=>id+" 0 R").join(" ")}] >>`)];
    const parts=[bytes("%PDF-1.4\n%MILTON\n")],offsets=[];
    let length=parts[0].length;
    for(let i=1;i<objects.length;i++){
      offsets.push(length);
      for(const b of [bytes(`${i} 0 obj\n`),...objects[i],bytes("\nendobj\n")]){parts.push(b);length+=b.length}
    }
    parts.push(bytes(`xref\n0 ${objects.length}\n0000000000 65535 f \n${offsets.map(o=>String(o).padStart(10,"0")+" 00000 n \n").join("")}trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${length}\n%%EOF`));
    return new Blob(parts,{type:"application/pdf"});
  }
  async function prepare(data){
    const art={};
    await Promise.all([["emblem",1],["gate",4],["threshold",5]].map(async ([key,n])=>{
      const img=new Image();
      img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(window.GATES_CHAPTERS.illustration(n,data.model));
      try{await img.decode();art[key]=img}catch{}
    }));
    for(const img of [data.paper,data.seal])if(img?.decode)await img.decode().catch(()=>{});
    if(data.seal?.naturalWidth)art.seal=data.seal;
    return {...data,art};
  }
  async function save(data){
    const prepared=await prepare(data);
    let blob;
    try{blob=make(prepared)}catch(err){
      // Standalone file URLs can give raster assets opaque origins.
      if(err.name!=="SecurityError")throw err;
      blob=make({...prepared,paper:null,art:{}});
    }
    const url=URL.createObjectURL(blob),link=document.createElement("a");
    link.href=url;link.download="Milton-A-Record-of-Your-Choices.pdf";
    document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
  window.GATES_PDF={make,save,prepare};
})();
