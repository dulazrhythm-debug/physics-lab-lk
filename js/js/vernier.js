
(() => {
  const canvas = document.getElementById("vernierCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  canvas.width = 1000;
  canvas.height = 390;

  const state = {
    jawPosition: 315,
    objectType: "block",
    objectSize: 25,
    mode: "external"
  };

  const SCALE = 5;
  const FIXED_FACE = 175;
  const $ = id => document.getElementById(id);

  let dragging = false;
  let lastSize = state.objectSize;

  function rect(x,y,w,h,color) {
    ctx.fillStyle = color;
    ctx.fillRect(x,y,w,h);
  }

  function text(value,x,y,size,color,align="left") {
    ctx.fillStyle = color;
    ctx.font = `bold ${size}px Arial`;
    ctx.textAlign = align;
    ctx.fillText(value,x,y);
  }

  function metal(x,y,w,h) {
    const g = ctx.createLinearGradient(x,y,x+w,y);
    g.addColorStop(0,"#61778e");
    g.addColorStop(.35,"#eef4fa");
    g.addColorStop(.65,"#9bafc2");
    g.addColorStop(1,"#52677d");
    rect(x,y,w,h,g);
  }

  function background() {
    rect(0,0,1000,390,"#101b2c");

    ctx.strokeStyle="rgba(130,170,220,.07)";
    ctx.lineWidth=1;

    for(let x=0;x<1000;x+=25){
      ctx.beginPath();
      ctx.moveTo(x,0);
      ctx.lineTo(x,390);
      ctx.stroke();
    }

    for(let y=0;y<390;y+=25){
      ctx.beginPath();
      ctx.moveTo(0,y);
      ctx.lineTo(1000,y);
      ctx.stroke();
    }

    text("VERNIER CALIPERS",35,35,14,"#82baff");
  }

  function drawBeam() {
    metal(125,230,800,38);

    // Main scale
    for(let i=0;i<=145;i++){
      const x=FIXED_FACE+i*SCALE;
      if(x>915) break;

      const height=i%10===0?20:i%5===0?14:8;

      ctx.strokeStyle="#17283b";
      ctx.lineWidth=1;
      ctx.beginPath();
      ctx.moveTo(x,230);
      ctx.lineTo(x,230+height);
      ctx.stroke();

      if(i%10===0){
        text(String(i),x,220,11,"#c9d7e5","center");
      }
    }

    text("MAIN SCALE (mm)",850,215,11,"#8ebeff");
  }

  function drawObject() {
    const left=FIXED_FACE+1;
    const right=state.jawPosition-15;
    const width=Math.max(5,right-left);

    if(state.objectType==="sphere"){
      const radius=Math.max(12,Math.min(width/2,38));
      const cx=(left+right)/2;
      const g=ctx.createRadialGradient(cx-12,135,3,cx,155,radius+12);
      g.addColorStop(0,"#f5faff");
      g.addColorStop(.5,"#89a9c8");
      g.addColorStop(1,"#314b69");

      ctx.beginPath();
      ctx.arc(cx,155,radius,0,Math.PI*2);
      ctx.fillStyle=g;
      ctx.fill();
      ctx.strokeStyle="#dceafa";
      ctx.stroke();
    } else if(state.objectType==="cylinder"){
      rect(left,130,width,55,"#91a9c0");

      ctx.beginPath();
      ctx.ellipse(left,157.5,9,27.5,0,0,Math.PI*2);
      ctx.fillStyle="#e1ebf4";
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(right,157.5,9,27.5,0,0,Math.PI*2);
      ctx.fillStyle="#526c88";
      ctx.fill();

      ctx.strokeStyle="#dceafa";
      ctx.stroke();
    } else {
      const g=ctx.createLinearGradient(left,130,right,190);
      g.addColorStop(0,"#e9f1f8");
      g.addColorStop(.45,"#8da9c4");
      g.addColorStop(1,"#435c77");

      rect(left,130,width,55,g);
      ctx.strokeStyle="#e3edf7";
      ctx.strokeRect(left,130,width,55);
    }

    text("OBJECT", (left+right)/2,205,10,"#d6e6f8","center");
  }

  function drawJaws() {
    const x=state.jawPosition;

    // Fixed jaw
    metal(145,75,30,195);
    metal(145,75,30,12);

    // Movable jaw
    metal(x-15,75,30,195);
    metal(x-15,75,30,12);

    // Inner jaw edges
    rect(170,85,5,140,"#f0f5fa");
    rect(x-20,85,5,140,"#f0f5fa");

    // Slider and vernier scale
    metal(x-15,268,205,34);
    rect(x-15,268,205,2,"#f1f6fb");

    for(let i=0;i<=10;i++){
      const vx=x-15+i*9;

      ctx.strokeStyle="#17283b";
      ctx.beginPath();
      ctx.moveTo(vx,270);
      ctx.lineTo(vx,i%5===0?290:281);
      ctx.stroke();

      if(i%5===0){
        text(String(i),vx,299,10,"#17283b","center");
      }
    }

    text("VERNIER SCALE",x+95,316,10,"#a9c9ed","center");

    metal(x-23,330,46,13);
    text("DRAG JAW",x,363,10,"#8ebeff","center");
  }

  function calculate() {
    const reading=Math.max(
      0,
      Math.round(((state.jawPosition-190)/SCALE)*10)/10
    );

    const msr=Math.floor(reading+0.00001);
    const vsr=Math.round((reading-msr)*10);

    return {reading,msr,vsr};
  }

  function updateReadings() {
    const r=calculate();

    const final=$("finalReading");
    if(final) final.innerHTML=`${r.reading.toFixed(2)} <span>mm</span>`;

    if($("mainScaleReading"))
      $("mainScaleReading").textContent=r.msr.toFixed(2)+" mm";

    if($("vernierScaleReading"))
      $("vernierScaleReading").textContent=(r.vsr*0.1).toFixed(2)+" mm";

    if($("leastCount"))
      $("leastCount").textContent="0.10 mm";

    if($("zeroCorrection"))
      $("zeroCorrection").textContent="0.00 mm";
  }

  function draw() {
    if(state.objectSize!==lastSize){
      state.jawPosition=190+Number(state.objectSize)*SCALE;
      lastSize=state.objectSize;
    }

    state.jawPosition=Math.max(215,Math.min(850,state.jawPosition));

    background();
    drawBeam();
    drawObject();
    drawJaws();
    updateReadings();
  }

  function reset() {
    state.objectSize=25;
    state.objectType="block";
    state.mode="external";
    state.jawPosition=315;
    lastSize=25;
    draw();
  }

  function getPointer(event) {
    const r=canvas.getBoundingClientRect();
    return {
      x:(event.clientX-r.left)*canvas.width/r.width,
      y:(event.clientY-r.top)*canvas.height/r.height
    };
  }

  canvas.addEventListener("pointerdown",event=>{
    const p=getPointer(event);

    if(p.x>=state.jawPosition-30 &&
       p.x<=state.jawPosition+30 &&
       p.y>=65 && p.y<=370){
      dragging=true;
      canvas.setPointerCapture(event.pointerId);
    }
  });

  canvas.addEventListener("pointermove",event=>{
    if(!dragging) return;

    const p=getPointer(event);
    state.jawPosition=Math.max(215,Math.min(850,p.x));

    state.objectSize=Math.round(
      ((state.jawPosition-190)/SCALE)*10
    )/10;

    lastSize=state.objectSize;

    if($("objectSize")){
      $("objectSize").value=Math.max(
        Number($("objectSize").min),
        Math.min(Number($("objectSize").max),state.objectSize)
      );
    }

    if($("objectSizeValue"))
      $("objectSizeValue").textContent=state.objectSize;

    draw();
  });

  canvas.addEventListener("pointerup",()=>dragging=false);
  canvas.addEventListener("pointercancel",()=>dragging=false);

  window.PHYSICS_Vernier={state,draw,reset};

  draw();
})();
