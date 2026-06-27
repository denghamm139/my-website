(function(){const l=document.createElement("link").relList;if(l&&l.supports&&l.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const T={A:.5,B:.65},c=1.3,h=[{model:"TMC24A",nm:2,spring:"none",voltage:"24v",control:"onOff",aux:"none",speed:"35 s",note:"快速运行执行器，适合小风阀。"},{model:"TMC24A-S",nm:2,spring:"none",voltage:"24v",control:"onOff",aux:"one",speed:"35 s",note:"快速运行，带 1x SPDT。"},{model:"TMC24A-SR",nm:2,spring:"none",voltage:"24v",control:"modulating",aux:"none",speed:"35 s",note:"快速运行调节型，2...10 V。"},{model:"TMC230A",nm:2,spring:"none",voltage:"230v",control:"onOff",aux:"none",speed:"35 s",note:"AC 100...240 V 快速运行。"},{model:"TMC230A-S",nm:2,spring:"none",voltage:"230v",control:"onOff",aux:"one",speed:"35 s",note:"AC 100...240 V，带 1x SPDT。"},{model:"TMC230ASR",nm:2,spring:"none",voltage:"230v",control:"modulating",aux:"none",speed:"35 s",note:"AC 100...240 V 调节型。"},{model:"LMC24A",nm:5,spring:"none",voltage:"24v",control:"onOff",aux:"none",speed:"35 s",note:"5 Nm 快速运行。"},{model:"LMC24A-S",nm:5,spring:"none",voltage:"24v",control:"onOff",aux:"one",speed:"35 s",note:"5 Nm，带 1x SPDT。"},{model:"LMC24A-SR",nm:5,spring:"none",voltage:"24v",control:"modulating",aux:"none",speed:"35 s",note:"5 Nm 调节型，2...10 V。"},{model:"LMC230A",nm:5,spring:"none",voltage:"230v",control:"onOff",aux:"none",speed:"35 s",note:"AC 100...240 V 快速运行。"},{model:"LMC230A-S",nm:5,spring:"none",voltage:"230v",control:"onOff",aux:"one",speed:"35 s",note:"AC 100...240 V，带 1x SPDT。"},{model:"LMC230ASR",nm:5,spring:"none",voltage:"230v",control:"modulating",aux:"none",speed:"35 s",note:"AC 100...240 V 调节型。"},{model:"NM24A",nm:10,spring:"none",voltage:"24v",control:"onOff",aux:"none",speed:"150 s",note:"10 Nm 标准执行器。"},{model:"NM24A-S",nm:10,spring:"none",voltage:"24v",control:"onOff",aux:"one",speed:"150 s",note:"10 Nm，带 1x SPDT。"},{model:"NM24A-SR",nm:10,spring:"none",voltage:"24v",control:"modulating",aux:"none",speed:"150 s",note:"10 Nm 调节型，2...10 V。"},{model:"NM230A",nm:10,spring:"none",voltage:"230v",control:"onOff",aux:"none",speed:"150 s",note:"AC 100...240 V 标准执行器。"},{model:"NM230A-S",nm:10,spring:"none",voltage:"230v",control:"onOff",aux:"one",speed:"150 s",note:"AC 100...240 V，带 1x SPDT。"},{model:"NM230ASR",nm:10,spring:"none",voltage:"230v",control:"modulating",aux:"none",speed:"150 s",note:"AC 100...240 V 调节型。"},{model:"NF24A-SR",nm:10,spring:"spring",voltage:"24v",control:"modulating",aux:"none",speed:"150 s",note:"自复位型，2...10 V。"},{model:"NFA",nm:10,spring:"spring",voltage:"230v",control:"onOff",aux:"none",speed:"75 s",note:"自复位型，AC 24...240 V / DC 24...125 V。"},{model:"NFA-S2",nm:10,spring:"spring",voltage:"230v",control:"onOff",aux:"two",speed:"75 s",note:"自复位型，2x SPDT。"},{model:"SM24A",nm:20,spring:"none",voltage:"24v",control:"onOff",aux:"none",speed:"150 s",note:"20 Nm 标准执行器。"},{model:"SM24A-S",nm:20,spring:"none",voltage:"24v",control:"onOff",aux:"one",speed:"150 s",note:"20 Nm，带 1x SPDT。"},{model:"SM24A-SR",nm:20,spring:"none",voltage:"24v",control:"modulating",aux:"none",speed:"150 s",note:"20 Nm 调节型，2...10 V。"},{model:"SM230A",nm:20,spring:"none",voltage:"230v",control:"onOff",aux:"none",speed:"150 s",note:"AC 100...240 V 标准执行器。"},{model:"SM230A-S",nm:20,spring:"none",voltage:"230v",control:"onOff",aux:"one",speed:"150 s",note:"AC 100...240 V，带 1x SPDT。"},{model:"SM230ASR",nm:20,spring:"none",voltage:"230v",control:"modulating",aux:"none",speed:"150 s",note:"AC 100...240 V 调节型。"},{model:"SF24A-SR",nm:20,spring:"spring",voltage:"24v",control:"modulating",aux:"none",speed:"150 s",note:"自复位型，2...10 V。"},{model:"SF24A-SR-S2",nm:20,spring:"spring",voltage:"24v",control:"modulating",aux:"two",speed:"150 s",note:"自复位型，2x SPDT。"},{model:"SFA",nm:20,spring:"spring",voltage:"230v",control:"onOff",aux:"none",speed:"75 s",note:"自复位型，AC 24...240 V / DC 24...125 V。"},{model:"SFA-S2",nm:20,spring:"spring",voltage:"230v",control:"onOff",aux:"two",speed:"75 s",note:"自复位型，2x SPDT。"},{model:"GR24A-R",nm:40,spring:"none",voltage:"24v",control:"onOff",aux:"none",speed:"150 s",note:"40 Nm RetroFIT+。"},{model:"GR24A-SR-7",nm:40,spring:"none",voltage:"24v",control:"modulating",aux:"none",speed:"150 s",note:"40 Nm 调节型，F07。"},{model:"GR230A-R",nm:40,spring:"none",voltage:"230v",control:"onOff",aux:"none",speed:"150 s",note:"AC 100...240 V RetroFIT+。"},{model:"GK24A-1",nm:40,spring:"spring",voltage:"24v",control:"onOff",aux:"none",speed:"150 s",note:"自复位型 40 Nm。"},{model:"GK24A-SR",nm:40,spring:"spring",voltage:"24v",control:"modulating",aux:"none",speed:"150 s",note:"自复位型 40 Nm，2...10 V。"}],n={area:"",damperForm:"A",theoreticalTorque:null,requiredTorque:null,nearestTorque:null,spring:"none",voltage:"24v",control:"onOff",aux:"none",matched:null};document.querySelector("#app").innerHTML=`
  <main class="selector-app">
    <header class="top-strip">
      <div>
        <p>Belimo / 搏力谋风阀执行器</p>
        <h1>风阀执行器选型工作台</h1>
      </div>
      <a class="phone-link" href="tel:02157610556">021-57610556</a>
    </header>

    <section class="workflow">
      <article class="input-panel">
        <div class="panel-title">
          <span>01</span>
          <div>
            <h2>风阀扭矩计算</h2>
            <p>先算理论扭矩，再把结果送入执行器数据库做匹配。</p>
          </div>
        </div>

        <label class="field">
          <span>风阀面积 A（m²）</span>
          <input id="areaInput" type="number" min="0" step="0.01" placeholder="请输入风阀面积" />
        </label>

        <div class="field">
          <span>风阀形式</span>
          <div class="segmented" data-group="damperForm">
            <button type="button" class="segment active" data-value="A">
              A
              <small>标准工况</small>
            </button>
            <button type="button" class="segment" data-value="B">
              B
              <small>高阻工况</small>
            </button>
          </div>
        </div>

        <button type="button" id="calcButton" class="main-button">计算风阀扭矩</button>
      </article>

      <article class="summary-panel">
        <div class="panel-title compact">
          <span>结果</span>
          <div>
            <h2>扭矩联动摘要</h2>
            <p>理论扭矩会自动转换成可匹配的执行器档位。</p>
          </div>
        </div>

        <div class="metric-card">
          <small>理论扭矩</small>
          <strong id="theoreticalValue">-- N.m</strong>
        </div>

        <div class="metric-card highlight">
          <small>匹配阈值（1.3 倍）</small>
          <strong id="requiredValue">-- N.m</strong>
        </div>

        <div class="metric-card">
          <small>命中档位</small>
          <strong id="matchValue">-- N.m</strong>
        </div>

        <p class="hint" id="calcHint">输入面积后点击计算，系统会先算理论扭矩，再去执行器数据库里找最小满足的 N.m。</p>

        <button type="button" id="matchButton" class="main-button blue" disabled>匹配执行器型号</button>
      </article>

      <article class="input-panel">
        <div class="panel-title">
          <span>02</span>
          <div>
            <h2>执行器参数</h2>
            <p>按扭矩、复位、电压、控制方式和辅助开关筛选。</p>
          </div>
        </div>

        <div class="field">
          <span>复位功能</span>
          <div class="segmented" data-group="spring">
            <button type="button" class="segment active" data-value="none">
              A
              <small>无复位</small>
            </button>
            <button type="button" class="segment" data-value="spring">
              B
              <small>自复位</small>
            </button>
          </div>
        </div>

        <div class="field">
          <span>供电电压</span>
          <div class="segmented" data-group="voltage">
            <button type="button" class="segment active" data-value="24v">
              A
              <small>AC/DC 24V</small>
            </button>
            <button type="button" class="segment" data-value="230v">
              B
              <small>AC 230V</small>
            </button>
          </div>
        </div>

        <div class="field">
          <span>控制方式</span>
          <div class="segmented" data-group="control">
            <button type="button" class="segment active" data-value="onOff">
              A
              <small>开关 / 三态</small>
            </button>
            <button type="button" class="segment" data-value="modulating">
              B
              <small>调节型</small>
            </button>
          </div>
        </div>

        <div class="field">
          <span>辅助开关</span>
          <div class="segmented" data-group="aux">
            <button type="button" class="segment active" data-value="none">
              A
              <small>无</small>
            </button>
            <button type="button" class="segment" data-value="one">
              B
              <small>1 个</small>
            </button>
            <button type="button" class="segment" data-value="two">
              C
              <small>2 个</small>
            </button>
          </div>
        </div>
      </article>
    </section>
  </main>

  <dialog id="resultDialog" class="result-dialog">
    <div class="dialog-toolbar">
      <strong>匹配结果</strong>
      <button type="button" id="closeDialog">关闭</button>
    </div>
    <div id="resultContent"></div>
  </dialog>
`;const C=document.querySelector("#areaInput"),v=document.querySelector("#theoreticalValue"),f=document.querySelector("#requiredValue"),u=document.querySelector("#matchValue"),i=document.querySelector("#calcHint"),m=document.querySelector("#matchButton"),p=document.querySelector("#resultDialog"),A=document.querySelector("#resultContent");function x(t){return Math.round(t*100)/100}function d(t){return new Intl.NumberFormat("zh-CN",{minimumFractionDigits:0,maximumFractionDigits:2}).format(t)}function q(t,l){n[t]=l,document.querySelectorAll(`[data-group="${t}"] .segment`).forEach(e=>{e.classList.toggle("active",e.dataset.value===l)})}function S(t){return[t.spring===n.spring,t.voltage===n.voltage,t.control===n.control,t.aux===n.aux].filter(Boolean).length}function N(t){return h.map(e=>e.nm).filter(e=>e>=t).sort((e,a)=>e-a)[0]??null}function y(){const t=Number(C.value);if(!Number.isFinite(t)||t<=0){n.theoreticalTorque=null,n.requiredTorque=null,n.nearestTorque=null,n.matched=null,v.textContent="-- N.m",f.textContent="-- N.m",u.textContent="-- N.m",m.disabled=!0,i.textContent="请输入大于 0 的风阀面积。",i.classList.add("error");return}const l=T[n.damperForm],e=x(t*l),a=x(e*c);n.area=t,n.theoreticalTorque=e,n.requiredTorque=a,n.nearestTorque=N(a),n.matched=null,v.textContent=`${d(e)} N.m`,f.textContent=`≥ ${d(a)} N.m`,u.textContent=n.nearestTorque==null?"无可用档位":`${n.nearestTorque} N.m`,m.disabled=n.nearestTorque==null,i.classList.remove("error"),i.textContent=n.nearestTorque==null?`已按 K=${l} 和安全系数 S=${c} 计算，但当前数据库缺少足够扭矩档位。`:`已按 K=${l} 和安全系数 S=${c} 计算，并联动到 ${n.nearestTorque} N.m 档位。`}function V(){if(n.requiredTorque==null){i.textContent="请先计算风阀扭矩。",i.classList.add("error");return}const t=N(n.requiredTorque);if(t==null){b({title:"暂无可匹配型号",message:"当前数据库中没有大于等于该扭矩的执行器，请补充更高扭矩档位。"});return}const l=h.filter(o=>o.nm===t),e=l.filter(o=>o.spring===n.spring&&o.voltage===n.voltage&&o.control===n.control&&o.aux===n.aux),s=(e.length>0?e:[...l].sort((o,r)=>{const g=S(r)-S(o);return g!==0?g:o.model.localeCompare(r.model,"zh-CN")}))[0];n.matched=s,u.textContent=`${s.nm} N.m`,b({title:"执行器已匹配",subtitle:e.length>0?"扭矩与功能参数都已命中":"扭矩已命中，功能参数取最接近档位",match:s})}function b({title:t,subtitle:l,match:e,message:a}){if(a){A.innerHTML=`
      <div class="message-box">
        <h2>${t}</h2>
        <p>${a}</p>
      </div>
    `,p.showModal();return}A.innerHTML=`
    <section class="result-layout">
      <div class="product-card">
        <div class="product-illustration">
          <span>BELIMO</span>
        </div>
        <p>${l}</p>
        <h2>${e.model}</h2>
        <span>${e.note}</span>
      </div>
      <div class="spec-table">
        <div><span>风阀面积</span><strong>${d(n.area)} m²</strong></div>
        <div><span>理论扭矩</span><strong>${d(n.theoreticalTorque)} N.m</strong></div>
        <div><span>匹配阈值</span><strong>≥ ${d(n.requiredTorque)} N.m</strong></div>
        <div><span>执行器额定扭矩</span><strong>${e.nm} N.m</strong></div>
        <div><span>复位功能</span><strong>${e.spring==="spring"?"自复位":"无复位"}</strong></div>
        <div><span>供电电压</span><strong>${e.voltage==="24v"?"AC/DC 24V":"AC 230V"}</strong></div>
        <div><span>控制方式</span><strong>${e.control==="modulating"?"调节型":"开关 / 三态"}</strong></div>
        <div><span>辅助开关</span><strong>${e.aux==="two"?"2 个":e.aux==="one"?"1 个":"无"}</strong></div>
      </div>
    </section>
    <footer class="result-footer">
      <p>匹配规则：执行器额定扭矩必须大于等于 1.3 倍理论扭矩，然后在数据库里取最小满足值。</p>
      <a href="tel:02157610556">电话咨询 021-57610556</a>
    </footer>
  `,p.showModal()}document.querySelectorAll(".segmented").forEach(t=>{t.addEventListener("click",l=>{const e=l.target.closest(".segment");e&&q(t.dataset.group,e.dataset.value)})});document.querySelector("#calcButton").addEventListener("click",y);document.querySelector("#matchButton").addEventListener("click",V);document.querySelector("#closeDialog").addEventListener("click",()=>p.close());C.addEventListener("input",()=>{m.disabled=!0,u.textContent="-- N.m"});
