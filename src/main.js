import './style.css';

const FORM_FACTORS = {
  A: 0.5,
  B: 0.65,
};

const SAFETY_FACTOR = 1.3;

const catalog = [
  {
    model: 'TMC24A',
    nm: 2,
    spring: 'none',
    voltage: '24v',
    control: 'onOff',
    aux: 'none',
    speed: '35 s',
    note: '快速运行执行器，适合小风阀。',
  },
  {
    model: 'TMC24A-S',
    nm: 2,
    spring: 'none',
    voltage: '24v',
    control: 'onOff',
    aux: 'one',
    speed: '35 s',
    note: '快速运行，带 1x SPDT。',
  },
  {
    model: 'TMC24A-SR',
    nm: 2,
    spring: 'none',
    voltage: '24v',
    control: 'modulating',
    aux: 'none',
    speed: '35 s',
    note: '快速运行调节型，2...10 V。',
  },
  {
    model: 'TMC230A',
    nm: 2,
    spring: 'none',
    voltage: '230v',
    control: 'onOff',
    aux: 'none',
    speed: '35 s',
    note: 'AC 100...240 V 快速运行。',
  },
  {
    model: 'TMC230A-S',
    nm: 2,
    spring: 'none',
    voltage: '230v',
    control: 'onOff',
    aux: 'one',
    speed: '35 s',
    note: 'AC 100...240 V，带 1x SPDT。',
  },
  {
    model: 'TMC230ASR',
    nm: 2,
    spring: 'none',
    voltage: '230v',
    control: 'modulating',
    aux: 'none',
    speed: '35 s',
    note: 'AC 100...240 V 调节型。',
  },
  {
    model: 'LMC24A',
    nm: 5,
    spring: 'none',
    voltage: '24v',
    control: 'onOff',
    aux: 'none',
    speed: '35 s',
    note: '5 Nm 快速运行。',
  },
  {
    model: 'LMC24A-S',
    nm: 5,
    spring: 'none',
    voltage: '24v',
    control: 'onOff',
    aux: 'one',
    speed: '35 s',
    note: '5 Nm，带 1x SPDT。',
  },
  {
    model: 'LMC24A-SR',
    nm: 5,
    spring: 'none',
    voltage: '24v',
    control: 'modulating',
    aux: 'none',
    speed: '35 s',
    note: '5 Nm 调节型，2...10 V。',
  },
  {
    model: 'LMC230A',
    nm: 5,
    spring: 'none',
    voltage: '230v',
    control: 'onOff',
    aux: 'none',
    speed: '35 s',
    note: 'AC 100...240 V 快速运行。',
  },
  {
    model: 'LMC230A-S',
    nm: 5,
    spring: 'none',
    voltage: '230v',
    control: 'onOff',
    aux: 'one',
    speed: '35 s',
    note: 'AC 100...240 V，带 1x SPDT。',
  },
  {
    model: 'LMC230ASR',
    nm: 5,
    spring: 'none',
    voltage: '230v',
    control: 'modulating',
    aux: 'none',
    speed: '35 s',
    note: 'AC 100...240 V 调节型。',
  },
  {
    model: 'NM24A',
    nm: 10,
    spring: 'none',
    voltage: '24v',
    control: 'onOff',
    aux: 'none',
    speed: '150 s',
    note: '10 Nm 标准执行器。',
  },
  {
    model: 'NM24A-S',
    nm: 10,
    spring: 'none',
    voltage: '24v',
    control: 'onOff',
    aux: 'one',
    speed: '150 s',
    note: '10 Nm，带 1x SPDT。',
  },
  {
    model: 'NM24A-SR',
    nm: 10,
    spring: 'none',
    voltage: '24v',
    control: 'modulating',
    aux: 'none',
    speed: '150 s',
    note: '10 Nm 调节型，2...10 V。',
  },
  {
    model: 'NM230A',
    nm: 10,
    spring: 'none',
    voltage: '230v',
    control: 'onOff',
    aux: 'none',
    speed: '150 s',
    note: 'AC 100...240 V 标准执行器。',
  },
  {
    model: 'NM230A-S',
    nm: 10,
    spring: 'none',
    voltage: '230v',
    control: 'onOff',
    aux: 'one',
    speed: '150 s',
    note: 'AC 100...240 V，带 1x SPDT。',
  },
  {
    model: 'NM230ASR',
    nm: 10,
    spring: 'none',
    voltage: '230v',
    control: 'modulating',
    aux: 'none',
    speed: '150 s',
    note: 'AC 100...240 V 调节型。',
  },
  {
    model: 'NF24A-SR',
    nm: 10,
    spring: 'spring',
    voltage: '24v',
    control: 'modulating',
    aux: 'none',
    speed: '150 s',
    note: '自复位型，2...10 V。',
  },
  {
    model: 'NFA',
    nm: 10,
    spring: 'spring',
    voltage: '230v',
    control: 'onOff',
    aux: 'none',
    speed: '75 s',
    note: '自复位型，AC 24...240 V / DC 24...125 V。',
  },
  {
    model: 'NFA-S2',
    nm: 10,
    spring: 'spring',
    voltage: '230v',
    control: 'onOff',
    aux: 'two',
    speed: '75 s',
    note: '自复位型，2x SPDT。',
  },
  {
    model: 'SM24A',
    nm: 20,
    spring: 'none',
    voltage: '24v',
    control: 'onOff',
    aux: 'none',
    speed: '150 s',
    note: '20 Nm 标准执行器。',
  },
  {
    model: 'SM24A-S',
    nm: 20,
    spring: 'none',
    voltage: '24v',
    control: 'onOff',
    aux: 'one',
    speed: '150 s',
    note: '20 Nm，带 1x SPDT。',
  },
  {
    model: 'SM24A-SR',
    nm: 20,
    spring: 'none',
    voltage: '24v',
    control: 'modulating',
    aux: 'none',
    speed: '150 s',
    note: '20 Nm 调节型，2...10 V。',
  },
  {
    model: 'SM230A',
    nm: 20,
    spring: 'none',
    voltage: '230v',
    control: 'onOff',
    aux: 'none',
    speed: '150 s',
    note: 'AC 100...240 V 标准执行器。',
  },
  {
    model: 'SM230A-S',
    nm: 20,
    spring: 'none',
    voltage: '230v',
    control: 'onOff',
    aux: 'one',
    speed: '150 s',
    note: 'AC 100...240 V，带 1x SPDT。',
  },
  {
    model: 'SM230ASR',
    nm: 20,
    spring: 'none',
    voltage: '230v',
    control: 'modulating',
    aux: 'none',
    speed: '150 s',
    note: 'AC 100...240 V 调节型。',
  },
  {
    model: 'SF24A-SR',
    nm: 20,
    spring: 'spring',
    voltage: '24v',
    control: 'modulating',
    aux: 'none',
    speed: '150 s',
    note: '自复位型，2...10 V。',
  },
  {
    model: 'SF24A-SR-S2',
    nm: 20,
    spring: 'spring',
    voltage: '24v',
    control: 'modulating',
    aux: 'two',
    speed: '150 s',
    note: '自复位型，2x SPDT。',
  },
  {
    model: 'SFA',
    nm: 20,
    spring: 'spring',
    voltage: '230v',
    control: 'onOff',
    aux: 'none',
    speed: '75 s',
    note: '自复位型，AC 24...240 V / DC 24...125 V。',
  },
  {
    model: 'SFA-S2',
    nm: 20,
    spring: 'spring',
    voltage: '230v',
    control: 'onOff',
    aux: 'two',
    speed: '75 s',
    note: '自复位型，2x SPDT。',
  },
  {
    model: 'GR24A-R',
    nm: 40,
    spring: 'none',
    voltage: '24v',
    control: 'onOff',
    aux: 'none',
    speed: '150 s',
    note: '40 Nm RetroFIT+。',
  },
  {
    model: 'GR24A-SR-7',
    nm: 40,
    spring: 'none',
    voltage: '24v',
    control: 'modulating',
    aux: 'none',
    speed: '150 s',
    note: '40 Nm 调节型，F07。',
  },
  {
    model: 'GR230A-R',
    nm: 40,
    spring: 'none',
    voltage: '230v',
    control: 'onOff',
    aux: 'none',
    speed: '150 s',
    note: 'AC 100...240 V RetroFIT+。',
  },
  {
    model: 'GK24A-1',
    nm: 40,
    spring: 'spring',
    voltage: '24v',
    control: 'onOff',
    aux: 'none',
    speed: '150 s',
    note: '自复位型 40 Nm。',
  },
  {
    model: 'GK24A-SR',
    nm: 40,
    spring: 'spring',
    voltage: '24v',
    control: 'modulating',
    aux: 'none',
    speed: '150 s',
    note: '自复位型 40 Nm，2...10 V。',
  },
];

const state = {
  area: '',
  damperForm: 'A',
  theoreticalTorque: null,
  requiredTorque: null,
  nearestTorque: null,
  spring: 'none',
  voltage: '24v',
  control: 'onOff',
  aux: 'none',
  matched: null,
};

document.querySelector('#app').innerHTML = `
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
`;

const areaInput = document.querySelector('#areaInput');
const theoreticalValue = document.querySelector('#theoreticalValue');
const requiredValue = document.querySelector('#requiredValue');
const matchValue = document.querySelector('#matchValue');
const calcHint = document.querySelector('#calcHint');
const matchButton = document.querySelector('#matchButton');
const resultDialog = document.querySelector('#resultDialog');
const resultContent = document.querySelector('#resultContent');

function roundTo2(value) {
  return Math.round(value * 100) / 100;
}

function prettyNumber(value) {
  return new Intl.NumberFormat('zh-CN', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value);
}

function updateOption(group, value) {
  state[group] = value;
  document.querySelectorAll(`[data-group="${group}"] .segment`).forEach((button) => {
    button.classList.toggle('active', button.dataset.value === value);
  });
}

function featureScore(item) {
  return [
    item.spring === state.spring,
    item.voltage === state.voltage,
    item.control === state.control,
    item.aux === state.aux,
  ].filter(Boolean).length;
}

function getNearestTorque(requiredTorque) {
  const candidate = catalog
    .map((item) => item.nm)
    .filter((nm) => nm >= requiredTorque)
    .sort((a, b) => a - b)[0];

  return candidate ?? null;
}

function calculateTorque() {
  const area = Number(areaInput.value);
  if (!Number.isFinite(area) || area <= 0) {
    state.theoreticalTorque = null;
    state.requiredTorque = null;
    state.nearestTorque = null;
    state.matched = null;
    theoreticalValue.textContent = '-- N.m';
    requiredValue.textContent = '-- N.m';
    matchValue.textContent = '-- N.m';
    matchButton.disabled = true;
    calcHint.textContent = '请输入大于 0 的风阀面积。';
    calcHint.classList.add('error');
    return;
  }

  const factor = FORM_FACTORS[state.damperForm];
  const theoretical = roundTo2(area * factor);
  const required = roundTo2(theoretical * SAFETY_FACTOR);

  state.area = area;
  state.theoreticalTorque = theoretical;
  state.requiredTorque = required;
  state.nearestTorque = getNearestTorque(required);
  state.matched = null;

  theoreticalValue.textContent = `${prettyNumber(theoretical)} N.m`;
  requiredValue.textContent = `≥ ${prettyNumber(required)} N.m`;
  matchValue.textContent = state.nearestTorque == null ? '无可用档位' : `${state.nearestTorque} N.m`;
  matchButton.disabled = state.nearestTorque == null;

  calcHint.classList.remove('error');
  calcHint.textContent =
    state.nearestTorque == null
      ? `已按 K=${factor} 和安全系数 S=${SAFETY_FACTOR} 计算，但当前数据库缺少足够扭矩档位。`
      : `已按 K=${factor} 和安全系数 S=${SAFETY_FACTOR} 计算，并联动到 ${state.nearestTorque} N.m 档位。`;
}

function pickMatch() {
  if (state.requiredTorque == null) {
    calcHint.textContent = '请先计算风阀扭矩。';
    calcHint.classList.add('error');
    return;
  }

  const nearestTorque = getNearestTorque(state.requiredTorque);

  if (nearestTorque == null) {
    showDialog({
      title: '暂无可匹配型号',
      message: '当前数据库中没有大于等于该扭矩的执行器，请补充更高扭矩档位。',
    });
    return;
  }

  const nearestTorquePool = catalog.filter((item) => item.nm === nearestTorque);
  const exactFeatureMatches = nearestTorquePool.filter(
    (item) =>
      item.spring === state.spring &&
      item.voltage === state.voltage &&
      item.control === state.control &&
      item.aux === state.aux,
  );

  const pool =
    exactFeatureMatches.length > 0
      ? exactFeatureMatches
      : [...nearestTorquePool].sort((a, b) => {
      const scoreDelta = featureScore(b) - featureScore(a);
      if (scoreDelta !== 0) return scoreDelta;
      return a.model.localeCompare(b.model, 'zh-CN');
    });

  const match = pool[0];
  state.matched = match;
  matchValue.textContent = `${match.nm} N.m`;

  showDialog({
    title: '执行器已匹配',
    subtitle:
      exactFeatureMatches.length > 0
        ? '扭矩与功能参数都已命中'
        : '扭矩已命中，功能参数取最接近档位',
    match,
  });
}

function showDialog({ title, subtitle, match, message }) {
  if (message) {
    resultContent.innerHTML = `
      <div class="message-box">
        <h2>${title}</h2>
        <p>${message}</p>
      </div>
    `;
    resultDialog.showModal();
    return;
  }

  resultContent.innerHTML = `
    <section class="result-layout">
      <div class="product-card">
        <div class="product-illustration">
          <span>BELIMO</span>
        </div>
        <p>${subtitle}</p>
        <h2>${match.model}</h2>
        <span>${match.note}</span>
      </div>
      <div class="spec-table">
        <div><span>风阀面积</span><strong>${prettyNumber(state.area)} m²</strong></div>
        <div><span>理论扭矩</span><strong>${prettyNumber(state.theoreticalTorque)} N.m</strong></div>
        <div><span>匹配阈值</span><strong>≥ ${prettyNumber(state.requiredTorque)} N.m</strong></div>
        <div><span>执行器额定扭矩</span><strong>${match.nm} N.m</strong></div>
        <div><span>复位功能</span><strong>${match.spring === 'spring' ? '自复位' : '无复位'}</strong></div>
        <div><span>供电电压</span><strong>${match.voltage === '24v' ? 'AC/DC 24V' : 'AC 230V'}</strong></div>
        <div><span>控制方式</span><strong>${match.control === 'modulating' ? '调节型' : '开关 / 三态'}</strong></div>
        <div><span>辅助开关</span><strong>${match.aux === 'two' ? '2 个' : match.aux === 'one' ? '1 个' : '无'}</strong></div>
      </div>
    </section>
    <footer class="result-footer">
      <p>匹配规则：执行器额定扭矩必须大于等于 1.3 倍理论扭矩，然后在数据库里取最小满足值。</p>
      <a href="tel:02157610556">电话咨询 021-57610556</a>
    </footer>
  `;
  resultDialog.showModal();
}

document.querySelectorAll('.segmented').forEach((group) => {
  group.addEventListener('click', (event) => {
    const button = event.target.closest('.segment');
    if (!button) return;
    updateOption(group.dataset.group, button.dataset.value);
  });
});

document.querySelector('#calcButton').addEventListener('click', calculateTorque);
document.querySelector('#matchButton').addEventListener('click', pickMatch);
document.querySelector('#closeDialog').addEventListener('click', () => resultDialog.close());

areaInput.addEventListener('input', () => {
  matchButton.disabled = true;
  matchValue.textContent = '-- N.m';
});
