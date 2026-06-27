// System wide operational states
let state = {
    upperBusLive: true,
    lowerBusLive: true,
    upperDisconnectClosed: true,
    lowerDisconnectClosed: true,
    bypassUpperDisconnectClosed: true,
    bypassLowerDisconnectClosed: true,
    rackUpperDisconnectClosed: true,
    rackLowerDisconnectClosed: true,
    upsOutputClosed: true,
    upsBatterySeconds: 40,
    batteries: ['good', 'good', 'good', 'good'],
    rackBatterySeconds: 5,
    rackBatteries: ['good', 'good', 'good', 'good', 'good'],
    joltStatus: 'good',
    rackBatteryTrayStatus: 'good',
    rackBatteryTrayOutputEnabled: true,
    rackSupplyTemp: 70,
    rackFailed: false,
    mcdus: [
        { status: 'good', enabled: true },
        { status: 'good', enabled: true },
        { status: 'good', enabled: true },
        { status: 'good', enabled: true },
        { status: 'good', enabled: true },
        { status: 'good', enabled: true }
    ],
    mtsPosition: 'UPPER',
    bypassMtsPosition: 'UPPER',
    outputMtsPosition: 'UPS',
    rackMtsPosition: 'UPPER',
    isTransitioning: false
};

// UI Core Registry Cache
const upperDiscEl = document.getElementById('disc-upper');
const lowerDiscEl = document.getElementById('disc-lower');
const bypassUpperDiscEl = document.getElementById('disc-bypass-upper');
const bypassLowerDiscEl = document.getElementById('disc-bypass-lower');
const rackUpperDiscEl = document.getElementById('disc-rack-upper');
const rackLowerDiscEl = document.getElementById('disc-rack-lower');
const bus1SourceEl = document.getElementById('bus-1-source');
const bus2SourceEl = document.getElementById('bus-2-source');
const bus1BarEl = document.getElementById('bus-1-bar');
const bus2BarEl = document.getElementById('bus-2-bar');
const bus1SourceTxt = document.getElementById('bus-1-source-text');
const bus2SourceTxt = document.getElementById('bus-2-source-text');
const upperStatusTxt = document.getElementById('upper-status-text');
const lowerStatusTxt = document.getElementById('lower-status-text');
const bypassUpperStatusTxt = document.getElementById('bypass-upper-status-text');
const bypassLowerStatusTxt = document.getElementById('bypass-lower-status-text');
const rackUpperStatusTxt = document.getElementById('rack-upper-status-text');
const rackLowerStatusTxt = document.getElementById('rack-lower-status-text');

const mtsHousing = document.getElementById('mts-housing');
const bypassMtsHousing = document.getElementById('bypass-mts-housing');
const outputMtsHousing = document.getElementById('output-mts-housing');
const rackMtsHousing = document.getElementById('rack-mts-housing');
const inputMtsButtons = document.querySelectorAll('[data-mts-group="input"] .mts-btn');
const bypassMtsButtons = document.querySelectorAll('[data-mts-group="bypass"] .mts-btn');
const outputMtsButtons = document.querySelectorAll('[data-mts-group="output"] .mts-btn');
const rackMtsButtons = document.querySelectorAll('[data-mts-group="rack"] .mts-btn');
const allMtsButtons = document.querySelectorAll('.mts-btn');
const upsEl = document.getElementById('ups');
const upsStatusTxt = document.getElementById('ups-status-text');
const upsOutputToggle = document.getElementById('ups-output-toggle');
const upsBatteryTxt = document.getElementById('ups-battery-text');
const replaceUpsBtn = document.getElementById('replace-ups-btn');
const upsReplacingOverlay = document.getElementById('ups-replacing-overlay');
const upsReplacingText = document.getElementById('ups-replacing-text');
const batteryModules = document.querySelectorAll('.battery-module');
const simulateBadBatteryBtn = document.getElementById('simulate-bad-battery');
const simulateBadMcduBtn = document.getElementById('simulate-bad-mcdu');
const simulateBadJoltBtn = document.getElementById('simulate-bad-jolt');
const simulateBadRackBatteryBtn = document.getElementById('simulate-bad-rack-battery');
const simulateBadRackTrayBtn = document.getElementById('simulate-bad-rack-tray');
const spareBatteryItems = document.querySelectorAll('.spare-battery');
const spareMcduItems = document.querySelectorAll('.spare-mcdu');
const spareRackBatteryItems = document.querySelectorAll('.spare-rack-battery');
const spareJoltItem = document.getElementById('spare-jolt');
const spareRackTrayItem = document.getElementById('spare-rack-tray');
const serviceTabs = document.querySelectorAll('.service-tab');
const serviceTabPanels = document.querySelectorAll('.service-tab-panel');
const removePartsBin = document.getElementById('remove-parts-bin');
const serviceStatus = document.getElementById('service-status');
const mcduModules = document.querySelectorAll('.mcdu-module');
const loadEl = document.getElementById('load');
const loadStatusTxt = document.getElementById('load-status-text');
const serverRackEl = document.getElementById('server-rack');
const serverRackStatusTxt = document.getElementById('server-rack-status');
const serverRackCoolingStatusTxt = document.getElementById('server-rack-cooling-status');
const rackBatteryTxt = document.getElementById('rack-battery-text');
const joltEl = document.getElementById('jolt');
const rackBatteryTrayEl = document.getElementById('rack-battery-tray');
const rackTrayOutputToggleEl = document.getElementById('rack-tray-output-toggle');
const rectifierModules = document.querySelectorAll('.rectifier-module');
const serverTrays = document.querySelectorAll('.server-tray');
const rackBatteryModules = document.querySelectorAll('.rack-battery');
const alertMsg = document.getElementById('alert-msg');
const rackOpLabel = document.getElementById('rack-op-label');
const rackOpBtn = document.getElementById('rack-op-btn');
const cornerAlert = document.getElementById('corner-alert');
const cornerAlertTitle = document.getElementById('corner-alert-title');
const cornerAlertBody = document.getElementById('corner-alert-body');
const cornerAlertClose = document.getElementById('corner-alert-close');
const modeLabel = document.getElementById('mode-label');
const incidentModal = document.getElementById('incident-modal');
const incidentModalTitle = document.getElementById('incident-modal-title');
const incidentModalBody = document.getElementById('incident-modal-body');
const incidentModalTime = document.getElementById('incident-modal-time');
const incidentModalAck = document.getElementById('incident-modal-ack');

// Line Trace Bus paths cache
const lineUpperToLower = document.getElementById('line-upper-to-lower');
const lineLowerToMts = document.getElementById('line-lower-to-mts');
const lineUpperToBypass = document.getElementById('line-upper-to-bypass');
const lineLowerToBypass = document.getElementById('line-lower-to-bypass');
const lineUpperToRack = document.getElementById('line-upper-to-rack');
const lineLowerToRack = document.getElementById('line-lower-to-rack');
const lineRackMtsToRack = document.getElementById('line-rack-mts-to-rack');
const lineMtsToUps = document.getElementById('line-mts-to-ups');
const lineUpsOutputRiser = document.getElementById('line-ups-output-riser');
const lineUpsOutputHorizontal = document.getElementById('line-ups-output-horizontal');
const lineUpsOutputVertical = document.getElementById('line-ups-output-vertical');
const lineBypassOutputVertical = document.getElementById('line-bypass-output-vertical');
const lineBypassOutputHorizontal = document.getElementById('line-bypass-output-horizontal');
const lineBypassOutputDrop = document.getElementById('line-bypass-output-drop');
const lineOutputToLoadHorizontal = document.getElementById('line-output-to-load-horizontal');
const lineOutputToLoad = document.getElementById('line-output-to-load');
const lineCoolingSupply = document.getElementById('line-cooling-supply');
const lineCoolingReturn = document.getElementById('line-cooling-return');
const rackReturnTempTxt = document.getElementById('rack-return-temp');
const rackSupplyTempTxt = document.getElementById('rack-supply-temp');
const processReturnTempTxt = document.getElementById('process-return-temp');
const processSupplyTempTxt = document.getElementById('process-supply-temp');
const cduRackHxTempTxt = document.getElementById('cdu-rack-hx-temp');
const cduPumpTempTxt = document.getElementById('cdu-pump-temp');
const cduProcessHxTempTxt = document.getElementById('cdu-process-hx-temp');
const rackFailureOverlay = document.getElementById('rack-failure-overlay');
const resetSimulationBtn = document.getElementById('reset-simulation');

// Rack operation expectation state
var rackShutdownExpected = false;
let prevRackHasPower = true;
var powerLossModalShown = false;
let thermalModalShown = false;

// Scenario system state
let activeScenario = null;
let scenarioPhase = 1;
let scenarioFailed = false;
let scenarioData = {};
let currentScenarioMode = 'simple';

// Scenario UI elements
const scenarioStatusBlock = document.getElementById('scenario-status-block');
const scenarioNameLabel = document.getElementById('scenario-name-label');
const scenarioPhaseLabel = document.getElementById('scenario-phase-label');
const scenarioDescLabel = document.getElementById('scenario-desc-label');
const scenarioStepsBtn = document.getElementById('scenario-steps-btn');
const scenarioStepsLabel = document.getElementById('scenario-steps-label');
const randomScenarioBtn = document.getElementById('random-scenario-btn');
const scenarioCompleteBtn = document.getElementById('scenario-complete-btn');
const scenarioModeSimpleBtn = document.getElementById('scenario-mode-simple-btn');
const scenarioModeComplexBtn = document.getElementById('scenario-mode-complex-btn');
const simpleScenarioPanel = document.getElementById('simple-scenario-panel');
const complexScenarioPanel = document.getElementById('complex-scenario-panel');
const scenarioModal = document.getElementById('scenario-modal');
const scenarioModalBox = document.getElementById('scenario-modal-box');
const scenarioModalEyebrow = document.getElementById('scenario-modal-eyebrow');
const scenarioModalTitle = document.getElementById('scenario-modal-title');
const scenarioModalBody = document.getElementById('scenario-modal-body');
const scenarioModalClose = document.getElementById('scenario-modal-close');

function showIncidentModal(title, body) {
    incidentModalTitle.textContent = title;
    incidentModalBody.textContent = body;
    incidentModalTime.textContent = `Incident time: ${new Date().toLocaleTimeString()}`;
    incidentModal.classList.add('visible');
    incidentModal.setAttribute('aria-hidden', 'false');
}

let cornerAlertType = null;

function showCornerAlert(type, title, body) {
    cornerAlertType = type;
    cornerAlertTitle.textContent = title;
    cornerAlertBody.textContent = body;
    cornerAlert.classList.add('visible');
}

function dismissCornerAlert() {
    cornerAlert.classList.remove('visible');
    cornerAlertType = null;
    powerLossModalShown = false;
    thermalModalShown = false;
}

cornerAlertClose.addEventListener('click', dismissCornerAlert);

function showScenarioModal(type, title, body, needsRackReset) {
    scenarioModalBox.className = 'scenario-modal-box';
    if (type === 'fail') scenarioModalBox.classList.add('fail');
    else if (type === 'partial') scenarioModalBox.classList.add('partial');

    scenarioModalEyebrow.textContent =
        type === 'fail' ? 'SCENARIO FAILED' :
        type === 'partial' ? 'SCENARIO COMPLETE — WITH NOTES' :
        'SCENARIO COMPLETE';
    scenarioModalTitle.textContent = title;
    scenarioModalBody.textContent = body;
    scenarioModalClose.textContent = needsRackReset ? 'RESET RACK & CLOSE' : 'CLOSE';
    scenarioModalClose.dataset.needsReset = needsRackReset ? 'yes' : 'no';

    scenarioModal.classList.add('visible');
    scenarioModal.setAttribute('aria-hidden', 'false');
}

scenarioModalClose.addEventListener('click', () => {
    scenarioModal.classList.remove('visible');
    scenarioModal.setAttribute('aria-hidden', 'true');

    if (scenarioModalClose.dataset.needsReset === 'yes') {
        state.rackFailed = false;
        state.rackSupplyTemp = 70;
        state.rackMtsPosition = 'UPPER';
        renderMtsButtonState(rackMtsButtons, 'UPPER');
        state.rackUpperDisconnectClosed = true;
        state.rackLowerDisconnectClosed = true;
        state.joltStatus = 'good';
        state.rackBatteryTrayStatus = 'good';
        state.rackBatteries = ['good', 'good', 'good', 'good', 'good'];
        state.rackBatteryTrayOutputEnabled = true;
        state.rackBatterySeconds = getMaxRackBatterySeconds();
        thermalModalShown = false;
        powerLossModalShown = false;
        rackShutdownExpected = false;
        rackOpLabel.textContent = 'Normal Rack Operation Expected';
        rackOpLabel.classList.remove('expecting-loss');
        rackOpLabel.classList.add('normal');
        rackOpBtn.textContent = 'RACK POWERDOWN REQUEST';
        setServiceStatus('Rack reset after scenario failure.');
        updateSystem();
    }
});

function updateScenarioUI(resetSteps = false) {
    if (!activeScenario) {
        scenarioStatusBlock.classList.remove('active');
        scenarioCompleteBtn.classList.remove('active');
        modeLabel.textContent = 'PLAYGROUND MODE';
        modeLabel.className = 'mode-label playground';
        scenarioStepsLabel.classList.remove('visible');
        scenarioStepsBtn.textContent = 'SHOW STEPS';
        return;
    }
    modeLabel.textContent = 'SCENARIO MODE';
    modeLabel.className = 'mode-label scenario';
    scenarioStatusBlock.classList.add('active');
    scenarioCompleteBtn.classList.add('active');
    scenarioNameLabel.textContent = activeScenario.name.toUpperCase();
    scenarioDescLabel.textContent = activeScenario.getPhaseDesc(scenarioPhase, scenarioData);

    if (activeScenario.getPhaseSteps) {
        scenarioStepsLabel.textContent = activeScenario.getPhaseSteps(scenarioPhase, scenarioData);
        scenarioStepsBtn.style.display = '';
    } else {
        scenarioStepsBtn.style.display = 'none';
    }

    if (resetSteps) {
        scenarioStepsLabel.classList.remove('visible');
        scenarioStepsBtn.textContent = 'SHOW STEPS';
    }

    if (activeScenario.phases > 1) {
        scenarioPhaseLabel.classList.add('active');
        scenarioPhaseLabel.textContent = `PHASE ${scenarioPhase} OF ${activeScenario.phases}`;
    } else {
        scenarioPhaseLabel.classList.remove('active');
    }
}

function startScenario(scenario) {
    activeScenario = scenario;
    scenarioPhase = 1;
    scenarioFailed = false;
    scenarioData = {};
    scenario.setup(scenarioData, state);
    updateScenarioUI(true);
    setServiceStatus(`Scenario: ${scenario.name}. Follow the instructions above.`);
    updateSystem();
}

function endScenario() {
    activeScenario = null;
    updateScenarioUI();
}

function notifyScenarioEvent(event, evData) {
    if (!activeScenario || scenarioFailed) return;
    if (!activeScenario.onEvent) return;
    const result = activeScenario.onEvent(event, evData, scenarioPhase, scenarioData, state);
    if (result && result.fail) {
        scenarioFailed = true;
        const needsReset = event === 'rack-power-loss' || event === 'thermal-failure';
        showScenarioModal('fail', 'SCENARIO FAILED', result.reason, needsReset);
        endScenario();
    }
}

function onScenarioComplete() {
    if (!activeScenario || scenarioFailed) return;

    const result = activeScenario.completeCheck(scenarioPhase, scenarioData, state);

    if (!result.pass) {
        scenarioFailed = true;
        showScenarioModal('fail', 'SCENARIO FAILED', result.message, false);
        endScenario();
        return;
    }

    if (scenarioPhase < activeScenario.phases) {
        scenarioPhase++;
        if (activeScenario.onPhaseStart) {
            activeScenario.onPhaseStart(scenarioPhase, scenarioData, state);
        }
        updateScenarioUI(true);
        setServiceStatus(`Phase ${scenarioPhase} of ${activeScenario.phases} — follow updated instructions.`);
        updateSystem();
        return;
    }

    const type = result.partial ? 'partial' : 'pass';
    showScenarioModal(type, 'PROCEDURE COMPLETE', result.message, false);
    endScenario();
    updateSystem();
}

randomScenarioBtn.addEventListener('click', () => {
    const all = [scenario1, scenario2, scenario3, scenario4, scenario5];
    startScenario(all[Math.floor(Math.random() * all.length)]);
});

scenarioStepsBtn.addEventListener('click', () => {
    const visible = scenarioStepsLabel.classList.toggle('visible');
    scenarioStepsBtn.textContent = visible ? 'HIDE STEPS' : 'SHOW STEPS';
});

scenarioCompleteBtn.addEventListener('click', onScenarioComplete);

scenarioModeSimpleBtn.addEventListener('click', () => {
    currentScenarioMode = 'simple';
    scenarioModeSimpleBtn.classList.add('active');
    scenarioModeComplexBtn.classList.remove('active');
    simpleScenarioPanel.style.display = '';
    complexScenarioPanel.classList.remove('active');
});

scenarioModeComplexBtn.addEventListener('click', () => {
    currentScenarioMode = 'complex';
    scenarioModeComplexBtn.classList.add('active');
    scenarioModeSimpleBtn.classList.remove('active');
    simpleScenarioPanel.style.display = 'none';
    complexScenarioPanel.classList.add('active');
});

incidentModalAck.addEventListener('click', () => {
    incidentModal.classList.remove('visible');
    incidentModal.setAttribute('aria-hidden', 'true');

    // Rack thermal / failure state
    state.rackFailed = false;
    state.rackSupplyTemp = 70;

    // Rack MTS back to default source
    state.rackMtsPosition = 'UPPER';
    renderMtsButtonState(rackMtsButtons, 'UPPER');

    // Rack disconnects back to closed
    state.rackUpperDisconnectClosed = true;
    state.rackLowerDisconnectClosed = true;

    // Rack components back to factory state
    state.joltStatus = 'good';
    state.rackBatteryTrayStatus = 'good';
    state.rackBatteries = ['good', 'good', 'good', 'good', 'good'];
    state.rackBatteryTrayOutputEnabled = true;
    state.rackBatterySeconds = getMaxRackBatterySeconds();

    thermalModalShown = false;
    powerLossModalShown = false;
    setServiceStatus('Rack reset to default state after incident.');
    updateSystem();
});

rackOpBtn.addEventListener('click', async () => {
    if (rackShutdownExpected) {
        rackShutdownExpected = false;
        powerLossModalShown = false;
        rackOpLabel.textContent = 'Normal Rack Operation Expected';
        rackOpLabel.classList.remove('expecting-loss');
        rackOpLabel.classList.add('normal');
        rackOpBtn.textContent = 'RACK POWERDOWN REQUEST';
    } else {
        rackOpBtn.disabled = true;
        rackOpBtn.classList.add('submitting');
        await new Promise(r => setTimeout(r, 1100));
        rackOpBtn.classList.remove('submitting');
        rackOpBtn.disabled = false;
        rackShutdownExpected = true;
        rackOpLabel.textContent = 'Rack Loss of Power Expected';
        rackOpLabel.classList.remove('normal');
        rackOpLabel.classList.add('expecting-loss');
        rackOpBtn.textContent = 'CANCEL — RETURN RACK TO NORMAL OPERATION';
        notifyScenarioEvent('powerdown-requested', {});
    }
});

resetSimulationBtn.addEventListener('click', () => {
    state.rackFailed = false;
    state.rackSupplyTemp = 70;
    state.rackBatterySeconds = getMaxRackBatterySeconds();
    thermalModalShown = false;
    powerLossModalShown = false;
    setServiceStatus('Rack replaced. CDU and power system state preserved.');
    updateSystem();
});

// Interaction Handler: Tap Disconnect 1
bus1SourceEl.addEventListener('click', () => {
    if (state.isTransitioning) return;
    state.upperBusLive = !state.upperBusLive;
    updateSystem();
});

bus2SourceEl.addEventListener('click', () => {
    if (state.isTransitioning) return;
    state.lowerBusLive = !state.lowerBusLive;
    updateSystem();
});

upperDiscEl.addEventListener('click', () => {
    if (state.isTransitioning) return;
    state.upperDisconnectClosed = !state.upperDisconnectClosed;
    updateSystem();
});

// Interaction Handler: Tap Disconnect 2
lowerDiscEl.addEventListener('click', () => {
    if (state.isTransitioning) return;
    state.lowerDisconnectClosed = !state.lowerDisconnectClosed;
    updateSystem();
});

bypassUpperDiscEl.addEventListener('click', () => {
    if (state.isTransitioning) return;
    state.bypassUpperDisconnectClosed = !state.bypassUpperDisconnectClosed;
    updateSystem();
});

bypassLowerDiscEl.addEventListener('click', () => {
    if (state.isTransitioning) return;
    state.bypassLowerDisconnectClosed = !state.bypassLowerDisconnectClosed;
    updateSystem();
});

rackUpperDiscEl.addEventListener('click', () => {
    if (state.isTransitioning) return;
    state.rackUpperDisconnectClosed = !state.rackUpperDisconnectClosed;
    updateSystem();
});

rackLowerDiscEl.addEventListener('click', () => {
    if (state.isTransitioning) return;
    state.rackLowerDisconnectClosed = !state.rackLowerDisconnectClosed;
    updateSystem();
});

upsOutputToggle.addEventListener('click', () => {
    if (state.isTransitioning) return;
    state.upsOutputClosed = !state.upsOutputClosed;
    updateSystem();
});

replaceUpsBtn.addEventListener('click', async () => {
    notifyScenarioEvent('ups-replaced', {});
    replaceUpsBtn.classList.remove('visible');
    upsOutputToggle.disabled = true;
    upsReplacingOverlay.classList.add('active');

    const step = async (msg, ms) => {
        upsReplacingText.textContent = msg;
        await new Promise(r => setTimeout(r, ms));
    };

    await step('DISCONNECTING...', 600);
    await step('REMOVING OLD UNIT', 700);
    await step('INSTALLING REPLACEMENT', 1000);
    await step('RUNNING SELF TEST...', 700);
    await step('ONLINE', 400);

    state.batteries = ['good', 'good', 'good', 'good'];
    state.upsBatterySeconds = getMaxBatterySeconds();
    state.upsOutputClosed = true;

    upsReplacingOverlay.classList.remove('active');
    upsOutputToggle.disabled = false;
    setServiceStatus('UPS unit replaced. All batteries fresh. Output restored.');
    updateSystem();
});

batteryModules.forEach(module => {
    module.addEventListener('dragstart', (e) => {
        const index = Number(module.getAttribute('data-battery-index'));

        if (state.batteries[index] === 'empty') {
            e.preventDefault();
            return;
        }

        e.dataTransfer.setData('text/plain', JSON.stringify({ source: 'ups', index }));
    });

    module.addEventListener('dragover', (e) => {
        e.preventDefault();
        module.classList.add('drag-over');
    });

    module.addEventListener('dragleave', () => {
        module.classList.remove('drag-over');
    });

    module.addEventListener('drop', (e) => {
        e.preventDefault();
        module.classList.remove('drag-over');

        const targetIndex = Number(module.getAttribute('data-battery-index'));
        const payload = getDragPayload(e);

        if (!payload || payload.source !== 'spare' || state.batteries[targetIndex] !== 'empty') {
            setServiceStatus('New batteries can only be installed into empty UPS slots.');
            return;
        }

        state.batteries[targetIndex] = 'good';
        setServiceStatus(`Installed new battery in B${targetIndex + 1}.`);
        updateSystem();
    });

    module.addEventListener('click', (e) => {
        const index = Number(module.getAttribute('data-battery-index'));
        if (state.batteries[index] === 'empty') return;
        toggleRemovalSelection(module, e);
    });

    module.addEventListener('contextmenu', async (e) => {
        e.preventDefault();
        if (selectedForRemoval !== module) return;
        const index = Number(module.getAttribute('data-battery-index'));
        selectedForRemoval = null;
        await animateRemoveToBin(module);
        removePart({ source: 'ups', index });
    });
});

spareBatteryItems.forEach(item => {
    item.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', JSON.stringify({ source: 'spare' }));
    });
});

mcduModules.forEach(module => {
    module.querySelector('.mcdu-toggle').addEventListener('click', (e) => {
        e.stopPropagation();
        const index = Number(module.getAttribute('data-mcdu-index'));
        const mcdu = state.mcdus[index];
        if (mcdu.status !== 'good') return;
        mcdu.enabled = !mcdu.enabled;
        setServiceStatus(`mCDU ${index + 1} switched ${mcdu.enabled ? 'ON' : 'OFF'}.`);
        updateSystem();
    });

    module.addEventListener('click', (e) => {
        const index = Number(module.getAttribute('data-mcdu-index'));
        if (state.mcdus[index].status === 'empty') return;
        toggleRemovalSelection(module, e);
    });

    module.addEventListener('contextmenu', async (e) => {
        e.preventDefault();
        if (selectedForRemoval !== module) return;
        const index = Number(module.getAttribute('data-mcdu-index'));
        selectedForRemoval = null;
        await animateRemoveToBin(module);
        removePart({ source: 'mcdu', index });
    });

    module.addEventListener('dragstart', (e) => {
        const index = Number(module.getAttribute('data-mcdu-index'));

        if (state.mcdus[index].status === 'empty') {
            e.preventDefault();
            return;
        }

        e.dataTransfer.setData('text/plain', JSON.stringify({ source: 'mcdu', index }));
    });

    module.addEventListener('dragover', (e) => {
        e.preventDefault();
        module.classList.add('drag-over');
    });

    module.addEventListener('dragleave', () => {
        module.classList.remove('drag-over');
    });

    module.addEventListener('drop', (e) => {
        e.preventDefault();
        module.classList.remove('drag-over');

        const targetIndex = Number(module.getAttribute('data-mcdu-index'));
        const payload = getDragPayload(e);

        if (!payload || payload.source !== 'spare-mcdu' || state.mcdus[targetIndex].status !== 'empty') {
            setServiceStatus('New mCDUs can only be installed into empty CDU slots.');
            return;
        }

        state.mcdus[targetIndex] = { status: 'good', enabled: true };
        setServiceStatus(`Installed new mCDU ${targetIndex + 1}.`);
        updateSystem();
    });
});

spareMcduItems.forEach(item => {
    item.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', JSON.stringify({ source: 'spare-mcdu' }));
    });
});

spareRackBatteryItems.forEach(item => {
    item.addEventListener('dragstart', (e) => {
        e.dataTransfer.setData('text/plain', JSON.stringify({ source: 'spare-rack-battery' }));
    });
});

spareJoltItem.addEventListener('dragstart', (e) => {
    e.dataTransfer.setData('text/plain', JSON.stringify({ source: 'spare-jolt' }));
});

spareRackTrayItem.addEventListener('dragstart', (e) => {
    e.dataTransfer.setData('text/plain', JSON.stringify({ source: 'spare-rack-tray' }));
});

serviceTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const activeTab = tab.getAttribute('data-service-tab');

        serviceTabs.forEach(item => {
            item.classList.toggle('active', item === tab);
        });

        serviceTabPanels.forEach(panel => {
            panel.classList.toggle('active', panel.getAttribute('data-service-panel') === activeTab);
        });
    });
});

rackBatteryModules.forEach(module => {
    module.addEventListener('dragstart', (e) => {
        const index = Number(module.getAttribute('data-rack-battery-index'));

        if (state.rackBatteries[index] === 'empty' || state.rackBatteryTrayStatus !== 'good') {
            e.preventDefault();
            return;
        }

        e.dataTransfer.setData('text/plain', JSON.stringify({ source: 'rack-battery', index }));
    });

    module.addEventListener('dragover', (e) => {
        e.preventDefault();
        module.classList.add('drag-over');
    });

    module.addEventListener('dragleave', () => {
        module.classList.remove('drag-over');
    });

    module.addEventListener('drop', (e) => {
        e.preventDefault();
        module.classList.remove('drag-over');

        const targetIndex = Number(module.getAttribute('data-rack-battery-index'));
        const payload = getDragPayload(e);

        if (!payload || payload.source !== 'spare-rack-battery') {
            setServiceStatus('Drag a new rack battery into an empty Battery Tray slot.');
            return;
        }

        if (!hasRackRectifierPower()) {
            setServiceStatus('Rack batteries can only be installed while the rack is on normal Jolt/rectifier power.');
            return;
        }

        if (state.rackBatteryTrayStatus !== 'good' || state.rackBatteries[targetIndex] !== 'empty') {
            setServiceStatus('New rack batteries can only be installed into empty slots in a good Battery Tray.');
            return;
        }

        state.rackBatteries[targetIndex] = 'good';
        setServiceStatus(`Installed rack battery B${targetIndex + 1}.`);
        updateSystem();
    });

    module.addEventListener('click', (e) => {
        const index = Number(module.getAttribute('data-rack-battery-index'));
        const status = state.rackBatteryTrayStatus === 'empty' ? 'empty' : state.rackBatteries[index];
        if (status === 'empty') return;
        toggleRemovalSelection(module, e);
    });

    module.addEventListener('contextmenu', async (e) => {
        e.preventDefault();
        if (selectedForRemoval !== module) return;
        const index = Number(module.getAttribute('data-rack-battery-index'));
        if (!hasRackRectifierPower()) {
            clearRemovalSelection();
            setServiceStatus('Rack batteries can only be hot-swapped while the rack is on normal Jolt/rectifier power.');
            return;
        }
        if (state.rackBatteryTrayStatus !== 'good') {
            clearRemovalSelection();
            setServiceStatus('The Battery Tray has failed; replace the tray assembly instead of individual batteries.');
            return;
        }
        selectedForRemoval = null;
        await animateRemoveToBin(module);
        removePart({ source: 'rack-battery', index });
    });
});

joltEl.addEventListener('dragstart', (e) => {
    if (state.joltStatus === 'empty') {
        e.preventDefault();
        return;
    }

    e.dataTransfer.setData('text/plain', JSON.stringify({ source: 'jolt' }));
});

joltEl.addEventListener('dragover', (e) => {
    e.preventDefault();
    joltEl.classList.add('drag-over');
});

joltEl.addEventListener('dragleave', () => {
    joltEl.classList.remove('drag-over');
});

joltEl.addEventListener('drop', (e) => {
    e.preventDefault();
    joltEl.classList.remove('drag-over');

    const payload = getDragPayload(e);

    if (!payload || payload.source !== 'spare-jolt') {
        setServiceStatus('Drag a new Jolt into the empty Jolt slot.');
        return;
    }

    if (isRackPowered()) {
        setServiceStatus('The rack must be shut down before installing a replacement Jolt.');
        return;
    }

    if (state.joltStatus !== 'empty') {
        setServiceStatus('Remove the failed Jolt before installing a replacement.');
        return;
    }

    state.joltStatus = 'good';
    setServiceStatus('Installed replacement Jolt.');
    updateSystem();
});

joltEl.addEventListener('click', (e) => {
    if (state.joltStatus === 'empty') return;
    toggleRemovalSelection(joltEl, e);
});

joltEl.addEventListener('contextmenu', async (e) => {
    e.preventDefault();
    if (selectedForRemoval !== joltEl) return;
    selectedForRemoval = null;
    await animateRemoveToBin(joltEl);
    removePart({ source: 'jolt' });
});

rackBatteryTrayEl.addEventListener('dragstart', (e) => {
    if (state.rackBatteryTrayStatus === 'empty') {
        e.preventDefault();
        return;
    }

    e.dataTransfer.setData('text/plain', JSON.stringify({ source: 'rack-tray' }));
});

rackBatteryTrayEl.addEventListener('dragover', (e) => {
    e.preventDefault();
    rackBatteryTrayEl.classList.add('drag-over');
});

rackBatteryTrayEl.addEventListener('dragleave', () => {
    rackBatteryTrayEl.classList.remove('drag-over');
});

rackBatteryTrayEl.addEventListener('drop', (e) => {
    e.preventDefault();
    rackBatteryTrayEl.classList.remove('drag-over');

    const payload = getDragPayload(e);

    if (!payload || payload.source !== 'spare-rack-tray') {
        setServiceStatus('Drag a new Battery Tray into the empty tray slot.');
        return;
    }

    if (!hasRackRectifierPower()) {
        setServiceStatus('Battery Tray replacement requires normal Jolt/rectifier power.');
        return;
    }

    if (state.rackBatteryTrayStatus !== 'empty') {
        setServiceStatus('Remove the failed Battery Tray before installing a replacement.');
        return;
    }

    state.rackBatteryTrayStatus = 'good';
    state.rackBatteries = ['empty', 'empty', 'empty', 'empty', 'empty'];
    setServiceStatus('Installed empty Battery Tray. Fill it with rack batteries.');
    updateSystem();
});

rackBatteryTrayEl.addEventListener('click', (e) => {
    if (state.rackBatteryTrayStatus === 'empty') return;
    toggleRemovalSelection(rackBatteryTrayEl, e);
});

rackTrayOutputToggleEl.addEventListener('click', (e) => {
    e.stopPropagation();
    if (state.rackBatteryTrayStatus !== 'good') return;
    state.rackBatteryTrayOutputEnabled = !state.rackBatteryTrayOutputEnabled;
    setServiceStatus(`Battery tray output ${state.rackBatteryTrayOutputEnabled ? 'enabled' : 'disabled'}.`);
    updateSystem();
});

rackBatteryTrayEl.addEventListener('contextmenu', async (e) => {
    e.preventDefault();
    if (selectedForRemoval !== rackBatteryTrayEl) return;
    if (!hasRackRectifierPower()) {
        clearRemovalSelection();
        setServiceStatus('Battery Tray replacement requires normal Jolt/rectifier power.');
        return;
    }
    selectedForRemoval = null;
    await animateRemoveToBin(rackBatteryTrayEl);
    removePart({ source: 'rack-tray' });
});

removePartsBin.addEventListener('dragover', (e) => {
    e.preventDefault();
    removePartsBin.classList.add('drag-over');
});

removePartsBin.addEventListener('dragleave', () => {
    removePartsBin.classList.remove('drag-over');
});

removePartsBin.addEventListener('drop', (e) => {
    e.preventDefault();
    removePartsBin.classList.remove('drag-over');
    removePart(getDragPayload(e));
});

function removePart(payload) {
    if (!payload) {
        setServiceStatus('Drag an installed failed part here to remove it.');
        return;
    }

    if (payload.source === 'ups') {
        const removedIndex = payload.index;
        const removedStatus = state.batteries[removedIndex];

        state.batteries[removedIndex] = 'empty';
        setServiceStatus(`Removed ${removedStatus.toUpperCase()} UPS battery B${removedIndex + 1}.`);
        updateSystem();
        return;
    }

    if (payload.source === 'mcdu') {
        const removedIndex = payload.index;
        const removedStatus = state.mcdus[removedIndex].status;

        state.mcdus[removedIndex] = { status: 'empty', enabled: false };
        setServiceStatus(`Removed ${removedStatus.toUpperCase()} mCDU ${removedIndex + 1}.`);
        updateSystem();
        return;
    }

    if (payload.source === 'rack-battery') {
        if (!hasRackRectifierPower()) {
            setServiceStatus('Rack batteries can only be hot-swapped while the rack is on normal Jolt/rectifier power.');
            return;
        }

        if (state.rackBatteryTrayStatus !== 'good') {
            setServiceStatus('The Battery Tray has failed; replace the tray assembly instead of individual batteries.');
            return;
        }

        const removedIndex = payload.index;
        const removedStatus = state.rackBatteries[removedIndex];

        state.rackBatteries[removedIndex] = 'empty';
        setServiceStatus(`Removed ${removedStatus.toUpperCase()} rack battery B${removedIndex + 1}.`);
        updateSystem();
        return;
    }

    if (payload.source === 'jolt') {
        const joltMtsPowerPresent = isRackMtsSourceLive();
        const joltTrayWasOn = state.rackBatteryTrayOutputEnabled;
        const joltBatterySeconds = state.rackBatterySeconds;
        state.joltStatus = 'empty';
        setServiceStatus('Removed Jolt. Install a replacement to restore rack power management.');
        notifyScenarioEvent('jolt-removed', {
            rackHasMtsPower: joltMtsPowerPresent,
            trayOutputEnabled: joltTrayWasOn,
            rackBatterySeconds: joltBatterySeconds,
        });
        if (joltMtsPowerPresent && !activeScenario) {
            thermalModalShown = true;
            state.rackFailed = true;
            showCornerAlert(null, 'ELECTRICAL SAFETY HAZARD', 'The Jolt was removed while the Rack MTS had live voltage at the Jolt terminals. The rack has been marked failed.');
        }
        updateSystem();
        return;
    }

    if (payload.source === 'rack-tray') {
        if (!hasRackRectifierPower()) {
            setServiceStatus('Battery Tray replacement requires normal Jolt/rectifier power.');
            return;
        }

        state.rackBatteryTrayStatus = 'empty';
        state.rackBatteries = ['empty', 'empty', 'empty', 'empty', 'empty'];
        state.rackBatterySeconds = 0;
        setServiceStatus('Removed failed Battery Tray. Drag in a new empty tray, then fill it with batteries.');
        updateSystem();
        return;
    }

    setServiceStatus('That part is a spare. Drag installed failed parts here to remove them.');
}

simulateBadBatteryBtn.addEventListener('click', () => {
    if (currentScenarioMode === 'simple') { startScenario(simpleScenarioBattery); return; }
    const nextGoodBattery = state.batteries.findIndex(status => status === 'good');
    if (nextGoodBattery !== -1) {
        state.batteries[nextGoodBattery] = 'bad';
        setServiceStatus(`Battery B${nextGoodBattery + 1} has failed. Drag it to Removed Batteries.`);
        updateSystem();
    } else {
        setServiceStatus('No good installed batteries are available to fail.');
    }
});

simulateBadMcduBtn.addEventListener('click', () => {
    if (currentScenarioMode === 'simple') { startScenario(simpleScenarioMcdu); return; }
    const nextGoodMcdu = state.mcdus.findIndex(mcdu => mcdu.status === 'good');
    if (nextGoodMcdu !== -1) {
        state.mcdus[nextGoodMcdu].status = 'bad';
        state.mcdus[nextGoodMcdu].enabled = false;
        setServiceStatus(`mCDU ${nextGoodMcdu + 1} has failed. Drag it to Removed mCDUs.`);
        updateSystem();
    } else {
        setServiceStatus('No good installed mCDUs are available to fail.');
    }
});

simulateBadJoltBtn.addEventListener('click', () => {
    if (currentScenarioMode === 'simple') { startScenario(simpleScenarioJolt); return; }
    if (state.joltStatus === 'good') {
        state.joltStatus = 'bad';
        setServiceStatus('Jolt has failed. Rack stays up on Battery Tray power until depleted. Shut the rack down before replacing the Jolt.');
        updateSystem();
    } else {
        setServiceStatus('No good installed Jolt is available to fail.');
    }
});

simulateBadRackBatteryBtn.addEventListener('click', () => {
    if (currentScenarioMode === 'simple') { startScenario(simpleScenarioRackBattery); return; }
    const nextGoodRackBattery = state.rackBatteries.findIndex(status => status === 'good');
    if (state.rackBatteryTrayStatus !== 'good') {
        setServiceStatus('The Battery Tray must be installed before simulating an individual rack battery failure.');
        return;
    }
    if (nextGoodRackBattery !== -1) {
        state.rackBatteries[nextGoodRackBattery] = 'bad';
        setServiceStatus(`Rack battery B${nextGoodRackBattery + 1} failed. Hot-swap it while rack normal Jolt/rectifier power is live.`);
        updateSystem();
    } else {
        setServiceStatus('No good rack batteries are available to fail.');
    }
});

simulateBadRackTrayBtn.addEventListener('click', () => {
    if (currentScenarioMode === 'simple') { startScenario(simpleScenarioBatteryTray); return; }
    if (state.rackBatteryTrayStatus === 'good') {
        state.rackBatteryTrayStatus = 'bad';
        state.rackBatteries = ['bad', 'bad', 'bad', 'bad', 'bad'];
        state.rackBatterySeconds = 0;
        setServiceStatus('Battery Tray failed. Replace the tray while normal Jolt/rectifier power is live, then fill it with batteries.');
        updateSystem();
    } else {
        setServiceStatus('No good Battery Tray is available to fail.');
    }
});

// Click-to-select / right-click-to-remove system
let selectedForRemoval = null;

function toggleRemovalSelection(el, e) {
    e.stopPropagation();
    if (selectedForRemoval && selectedForRemoval !== el) {
        selectedForRemoval.classList.remove('removable-selected');
    }
    if (selectedForRemoval === el) {
        el.classList.remove('removable-selected');
        selectedForRemoval = null;
        setServiceStatus('Deselected.');
    } else {
        el.classList.add('removable-selected');
        selectedForRemoval = el;
        setServiceStatus('Selected — right-click to send to the removal bin.');
    }
}

function clearRemovalSelection() {
    if (!selectedForRemoval) return;
    selectedForRemoval.classList.remove('removable-selected');
    selectedForRemoval = null;
}

async function animateRemoveToBin(sourceEl) {
    const src = sourceEl.getBoundingClientRect();
    const bin = removePartsBin.getBoundingClientRect();
    const clone = sourceEl.cloneNode(true);
    sourceEl.classList.remove('removable-selected');
    Object.assign(clone.style, {
        position: 'fixed',
        left: src.left + 'px',
        top: src.top + 'px',
        width: src.width + 'px',
        height: src.height + 'px',
        zIndex: '9999',
        margin: '0',
        pointerEvents: 'none',
        opacity: '1',
        boxSizing: 'border-box',
        transition: 'left 0.38s cubic-bezier(0.4,0,0.2,1), top 0.38s cubic-bezier(0.4,0,0.2,1), width 0.32s ease, height 0.32s ease, opacity 0.38s ease',
    });
    document.body.appendChild(clone);
    clone.getBoundingClientRect();
    Object.assign(clone.style, {
        left: (bin.left + bin.width / 2 - 20) + 'px',
        top: (bin.top + bin.height / 2 - 12) + 'px',
        width: '40px',
        height: '24px',
        opacity: '0',
    });
    await new Promise(r => setTimeout(r, 420));
    clone.remove();
}

document.addEventListener('click', clearRemovalSelection);

wireMtsControl(inputMtsButtons, 'mtsPosition', mtsHousing, ['UPPER', 'LOWER']);
wireMtsControl(bypassMtsButtons, 'bypassMtsPosition', bypassMtsHousing, ['UPPER', 'LOWER']);
wireMtsControl(outputMtsButtons, 'outputMtsPosition', outputMtsHousing, ['UPS', 'BYPASS']);
wireMtsControl(rackMtsButtons, 'rackMtsPosition', rackMtsHousing, ['UPPER', 'LOWER']);

function wireMtsControl(buttons, stateKey, housing, crossThrowPositions) {
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            const targetPosition = e.target.getAttribute('data-pos');

            if (state.isTransitioning || targetPosition === state[stateKey]) return;

            const isCrossThrow = crossThrowPositions.includes(state[stateKey]) &&
                                 crossThrowPositions.includes(targetPosition);

            if (isCrossThrow) {
                executeBreakBeforeMake(stateKey, buttons, housing, targetPosition);
            } else {
                state[stateKey] = targetPosition;
                renderMtsButtonState(buttons, targetPosition);
                if (stateKey === 'outputMtsPosition') {
                    notifyScenarioEvent('output-mts-changed', { to: targetPosition, wasApproved: rackShutdownExpected });
                }
                updateSystem();
            }
        });
    });
}

// Break Before Make Sequence Engine
async function executeBreakBeforeMake(stateKey, buttons, housing, finalDestination) {
    state.isTransitioning = true;
    disableMtsControls(true);

    state[stateKey] = 'OFF';
    renderMtsButtonState(buttons, 'OFF');
    alertMsg.style.visibility = 'visible';
    housing.classList.add('switching');
    updateSystem();

    // Wait for mechanical travel delay time block
    await new Promise(resolve => setTimeout(resolve, 350));

    state[stateKey] = finalDestination;
    renderMtsButtonState(buttons, finalDestination);
    if (stateKey === 'outputMtsPosition') {
        notifyScenarioEvent('output-mts-changed', { to: finalDestination, wasApproved: rackShutdownExpected });
    }
    alertMsg.style.visibility = 'hidden';
    housing.classList.remove('switching');

    state.isTransitioning = false;
    disableMtsControls(false);
    updateSystem();
}

function renderMtsButtonState(buttons, activePos) {
    buttons.forEach(btn => {
        if (btn.getAttribute('data-pos') === activePos) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function disableMtsControls(shouldDisable) {
    allMtsButtons.forEach(btn => btn.disabled = shouldDisable);
}

const BATTERY_SECONDS_PER_MODULE = 10;
const RACK_BATTERY_SECONDS_PER_MODULE = 10;

function getGoodBatteryCount() {
    return state.batteries.filter(status => status === 'good').length;
}

function getMaxBatterySeconds() {
    return getGoodBatteryCount() * BATTERY_SECONDS_PER_MODULE;
}

function getGoodRackBatteryCount() {
    if (state.rackBatteryTrayStatus !== 'good') return 0;
    return state.rackBatteries.filter(status => status === 'good').length;
}

function getMaxRackBatterySeconds() {
    if (state.rackBatteryTrayStatus !== 'good') return 0;
    return getGoodRackBatteryCount() * RACK_BATTERY_SECONDS_PER_MODULE;
}

function getActiveMcduCount() {
    return state.mcdus.filter(mcdu => mcdu.status === 'good' && mcdu.enabled).length;
}

function getDragPayload(e) {
    try {
        return JSON.parse(e.dataTransfer.getData('text/plain'));
    } catch (error) {
        return null;
    }
}

function setServiceStatus(message) {
    serviceStatus.innerText = message;
}

function isCoolingHealthy(cduInputHasPower) {
    return cduInputHasPower && getActiveMcduCount() >= 5;
}

function isRackMtsSourceLive() {
    const rackUpperFeederLive = state.upperBusLive && state.rackUpperDisconnectClosed;
    const rackLowerFeederLive = state.lowerBusLive && state.rackLowerDisconnectClosed;

    return (state.rackMtsPosition === 'UPPER' && rackUpperFeederLive) ||
           (state.rackMtsPosition === 'LOWER' && rackLowerFeederLive);
}

function hasRackRectifierPower() {
    return isRackMtsSourceLive();
}

function isRackPowered() {
    return hasRackRectifierPower() || (state.rackBatteryTrayOutputEnabled && state.rackBatterySeconds > 0);
}

function triggerRackFailure() {
    state.rackFailed = true;
    state.rackSupplyTemp = 85;
    setServiceStatus('Rack experienced catastrophic failure. Repair the CDU, then reset the rack.');
}

// State evaluation computation loop
function updateSystem() {
    let upperBusLive = state.upperBusLive;
    let lowerBusLive = state.lowerBusLive;

    // Map hot wires downstream from the disconnect stabs
    let upperFeederLive = upperBusLive && state.upperDisconnectClosed;
    let lowerFeederLive = lowerBusLive && state.lowerDisconnectClosed;
    let bypassUpperFeederLive = upperBusLive && state.bypassUpperDisconnectClosed;
    let bypassLowerFeederLive = lowerBusLive && state.bypassLowerDisconnectClosed;
    let rackUpperFeederLive = upperBusLive && state.rackUpperDisconnectClosed;
    let rackLowerFeederLive = lowerBusLive && state.rackLowerDisconnectClosed;

    // Determine line power states
    let lineUpperToLowerLive = upperFeederLive;
    let lineLowerToMtsLive = lowerFeederLive || upperFeederLive; // Hot leg pass-through trace logic
    let bypassMtsHasPower = false;
    if (state.bypassMtsPosition === 'UPPER' && bypassUpperFeederLive) {
        bypassMtsHasPower = true;
    } else if (state.bypassMtsPosition === 'LOWER' && bypassLowerFeederLive) {
        bypassMtsHasPower = true;
    }

    let rackMtsSourceLive = false;
    if (state.rackMtsPosition === 'UPPER' && rackUpperFeederLive) {
        rackMtsSourceLive = true;
    } else if (state.rackMtsPosition === 'LOWER' && rackLowerFeederLive) {
        rackMtsSourceLive = true;
    }

    let rackNormalPower = rackMtsSourceLive;

    if (rackNormalPower) {
        state.rackBatterySeconds = getMaxRackBatterySeconds();
    } else {
        state.rackBatterySeconds = Math.min(state.rackBatterySeconds, getMaxRackBatterySeconds());
    }

    let rackHasPower = rackNormalPower || (state.rackBatteryTrayOutputEnabled && state.rackBatterySeconds > 0);

    let upsInputHasPower = false;
    if (state.mtsPosition === 'UPPER' && upperFeederLive) {
        upsInputHasPower = true;
    } else if (state.mtsPosition === 'LOWER' && lowerFeederLive) {
            upsInputHasPower = true;
    }

    if (upsInputHasPower) {
        state.upsBatterySeconds = getMaxBatterySeconds();
    } else {
        state.upsBatterySeconds = Math.min(state.upsBatterySeconds, getMaxBatterySeconds());
    }

    let upsHasPower = state.upsOutputClosed && (upsInputHasPower || state.upsBatterySeconds > 0);

    let cduInputHasPower = false;
    if (state.outputMtsPosition === 'UPS' && upsHasPower) {
        cduInputHasPower = true;
    } else if (state.outputMtsPosition === 'BYPASS' && bypassMtsHasPower) {
        cduInputHasPower = true;
    }

    let coolingHealthy = isCoolingHealthy(cduInputHasPower);

    // Sync visual wiring indicators
    toggleLineState(lineUpperToLower, lineUpperToLowerLive);
    toggleLineState(lineLowerToMts, lineLowerToMtsLive);
    toggleLineState(lineUpperToBypass, bypassUpperFeederLive);
    toggleLineState(lineLowerToBypass, bypassLowerFeederLive || bypassUpperFeederLive);
    toggleLineState(lineUpperToRack, rackUpperFeederLive);
    toggleLineState(lineLowerToRack, rackLowerFeederLive || rackUpperFeederLive);
    toggleLineState(lineRackMtsToRack, rackMtsSourceLive);
    toggleLineState(lineMtsToUps, upsInputHasPower);
    toggleLineState(lineUpsOutputRiser, upsHasPower);
    toggleLineState(lineUpsOutputHorizontal, upsHasPower);
    toggleLineState(lineUpsOutputVertical, upsHasPower);
    toggleLineState(lineBypassOutputVertical, bypassMtsHasPower);
    toggleLineState(lineBypassOutputHorizontal, bypassMtsHasPower);
    toggleLineState(lineBypassOutputDrop, bypassMtsHasPower);
    toggleLineState(lineOutputToLoadHorizontal, cduInputHasPower);
    toggleLineState(lineOutputToLoad, cduInputHasPower);
    toggleLiquidState(lineCoolingSupply, coolingHealthy, rackHasPower);
    toggleLiquidState(lineCoolingReturn, coolingHealthy, rackHasPower);
    renderThermalState(rackHasPower, coolingHealthy, cduInputHasPower);

    // Redraw individual device borders and labels text states
    if (state.upperBusLive) {
        bus1SourceEl.classList.add('on');
        bus1BarEl.classList.add('live');
        bus1SourceTxt.innerText = 'ON';
    } else {
        bus1SourceEl.classList.remove('on');
        bus1BarEl.classList.remove('live');
        bus1SourceTxt.innerText = 'OFF';
    }

    if (state.lowerBusLive) {
        bus2SourceEl.classList.add('on');
        bus2BarEl.classList.add('live');
        bus2SourceTxt.innerText = 'ON';
    } else {
        bus2SourceEl.classList.remove('on');
        bus2BarEl.classList.remove('live');
        bus2SourceTxt.innerText = 'OFF';
    }

    if (state.upperDisconnectClosed) {
        upperDiscEl.classList.add('closed');
        upperStatusTxt.innerText = 'CLOSED';
    } else {
        upperDiscEl.classList.remove('closed');
        upperStatusTxt.innerText = 'OPEN';
    }

    if (state.lowerDisconnectClosed) {
        lowerDiscEl.classList.add('closed');
        lowerStatusTxt.innerText = 'CLOSED';
    } else {
        lowerDiscEl.classList.remove('closed');
        lowerStatusTxt.innerText = 'OPEN';
    }

    if (state.bypassUpperDisconnectClosed) {
        bypassUpperDiscEl.classList.add('closed');
        bypassUpperStatusTxt.innerText = 'CLOSED';
    } else {
        bypassUpperDiscEl.classList.remove('closed');
        bypassUpperStatusTxt.innerText = 'OPEN';
    }

    if (state.bypassLowerDisconnectClosed) {
        bypassLowerDiscEl.classList.add('closed');
        bypassLowerStatusTxt.innerText = 'CLOSED';
    } else {
        bypassLowerDiscEl.classList.remove('closed');
        bypassLowerStatusTxt.innerText = 'OPEN';
    }

    if (state.rackUpperDisconnectClosed) {
        rackUpperDiscEl.classList.add('closed');
        rackUpperStatusTxt.innerText = 'CLOSED';
    } else {
        rackUpperDiscEl.classList.remove('closed');
        rackUpperStatusTxt.innerText = 'OPEN';
    }

    if (state.rackLowerDisconnectClosed) {
        rackLowerDiscEl.classList.add('closed');
        rackLowerStatusTxt.innerText = 'CLOSED';
    } else {
        rackLowerDiscEl.classList.remove('closed');
        rackLowerStatusTxt.innerText = 'OPEN';
    }

    if (upsInputHasPower || upsHasPower) {
        upsEl.classList.add('online');
        upsStatusTxt.innerText = upsHasPower ? 'OUTPUT LIVE' : 'INPUT ONLINE';
    } else {
        upsEl.classList.remove('online');
        upsStatusTxt.innerText = 'OFFLINE';
    }

    if (state.upsOutputClosed) {
        upsOutputToggle.classList.add('closed');
        upsOutputToggle.innerText = 'OUTPUT CLOSED';
        replaceUpsBtn.classList.remove('visible');
    } else {
        upsOutputToggle.classList.remove('closed');
        upsOutputToggle.innerText = 'OUTPUT OPEN';
        replaceUpsBtn.classList.add('visible');
    }

    renderBatteryModules();
    upsBatteryTxt.innerText = `BATT ${getGoodBatteryCount()}/4 ${state.upsBatterySeconds}s`;

    renderMcduModules();

    const activeMcduCount = getActiveMcduCount();
    if (cduInputHasPower && activeMcduCount === 6) {
        loadEl.classList.add('online');
        loadEl.classList.remove('degraded');
        loadStatusTxt.innerText = 'ONLINE';
    } else if (cduInputHasPower && activeMcduCount >= 5) {
        loadEl.classList.add('online', 'degraded');
        loadStatusTxt.innerText = `N+1 ${activeMcduCount}/6`;
    } else if (cduInputHasPower) {
        loadEl.classList.add('online', 'degraded');
        loadStatusTxt.innerText = `INSUFFICIENT ${activeMcduCount}/6`;
    } else {
        loadEl.classList.remove('online');
        loadEl.classList.remove('degraded');
        loadStatusTxt.innerText = 'OFFLINE';
    }

    renderServerRack(rackNormalPower, rackHasPower, coolingHealthy, rackMtsSourceLive);

    // Expected power loss — auto-revert the powerdown request state
    if (prevRackHasPower && !rackHasPower && rackShutdownExpected) {
        rackShutdownExpected = false;
        powerLossModalShown = false;
        rackOpLabel.textContent = 'Normal Rack Operation Expected';
        rackOpLabel.classList.remove('expecting-loss');
        rackOpLabel.classList.add('normal');
        rackOpBtn.textContent = 'RACK POWERDOWN REQUEST';
    }

    // Unexpected power loss detection
    if (prevRackHasPower && !rackHasPower && !rackShutdownExpected && !powerLossModalShown) {
        powerLossModalShown = true;

        const reasons = [];

        if (!state.rackBatteryTrayOutputEnabled) {
            reasons.push('the battery tray output was disabled');
        } else if (state.rackBatteryTrayStatus !== 'good') {
            reasons.push(`the battery tray was ${state.rackBatteryTrayStatus === 'bad' ? 'failed' : 'removed'}`);
        } else if (state.rackBatterySeconds <= 0) {
            reasons.push('the battery tray was fully depleted');
        }

        if (!rackMtsSourceLive) {
            if (state.rackMtsPosition === 'OFF') {
                reasons.push('the Rack MTS was switched to OFF');
            } else {
                const isUpper = state.rackMtsPosition === 'UPPER';
                const busNum = isUpper ? 1 : 2;
                const discNum = isUpper ? 5 : 6;
                const busLive = isUpper ? upperBusLive : lowerBusLive;
                const discClosed = isUpper ? state.rackUpperDisconnectClosed : state.rackLowerDisconnectClosed;
                if (!busLive) {
                    reasons.push(`Bus ${busNum} (the Rack MTS source) was offline`);
                } else if (!discClosed) {
                    reasons.push(`Rack Bus ${busNum} disconnect (DISC ${discNum}) was open`);
                } else {
                    reasons.push('the Rack MTS lost its source power');
                }
            }
        } else if (state.joltStatus !== 'good') {
            reasons.push(`the Jolt rectifier was ${state.joltStatus === 'bad' ? 'failed' : 'removed'}`);
        }

        let detail;
        if (reasons.length === 0) {
            detail = 'The rack experienced a complete unplanned loss of power.';
        } else {
            const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
            const joined = reasons.length === 1
                ? cap(reasons[0])
                : cap(reasons.slice(0, -1).join(', ')) + ' and ' + reasons[reasons.length - 1];
            detail = `${joined}, resulting in a complete unplanned loss of power at the rack.`;
        }

        if (!activeScenario) {
            showCornerAlert('power-loss', 'UNEXPECTED RACK POWER LOSS', detail);
        }
        notifyScenarioEvent('rack-power-loss', { detail });
    }

    // Thermal failure detection
    if (state.rackFailed && !thermalModalShown) {
        thermalModalShown = true;

        let coolingDetail;
        if (!cduInputHasPower) {
            coolingDetail = 'The CDU lost input power, shutting down all active cooling.';
        } else {
            const active = getActiveMcduCount();
            if (active === 0) {
                coolingDetail = 'All mCDU modules were offline, providing zero cooling capacity.';
            } else {
                coolingDetail = `Only ${active} of 6 mCDU modules were active — a minimum of 5 is required for adequate cooling.`;
            }
        }

        if (!activeScenario) {
            showCornerAlert('thermal', 'RACK THERMAL FAILURE', `${coolingDetail} Rack supply temperature reached 85°F, causing server equipment damage.`);
        }
        notifyScenarioEvent('thermal-failure', { detail: coolingDetail });
    }

    prevRackHasPower = rackHasPower;

    // Auto-clear corner alert once the underlying problem is resolved
    if (cornerAlertType === 'power-loss' && rackHasPower) dismissCornerAlert();
    if (cornerAlertType === 'thermal' && !state.rackFailed) dismissCornerAlert();
}

function renderBatteryModules() {
    batteryModules.forEach(module => {
        const index = Number(module.getAttribute('data-battery-index'));
        const status = state.batteries[index];

        module.classList.remove('good', 'bad', 'empty');
        module.classList.add(status);
        module.innerText = status === 'empty' ? 'OPEN' : `B${index + 1}`;
        module.draggable = status !== 'empty';
        module.title = status === 'empty'
            ? 'Empty slot: drag a new battery here'
            : `Drag B${index + 1} to Removed Batteries`;
    });
}

function renderMcduModules() {
    mcduModules.forEach(module => {
        const index = Number(module.getAttribute('data-mcdu-index'));
        const mcdu = state.mcdus[index];

        module.classList.remove('good', 'bad', 'empty', 'on', 'off');
        module.classList.add(mcdu.status);
        if (mcdu.status === 'good') module.classList.add(mcdu.enabled ? 'on' : 'off');

        const labelEl = module.querySelector('.mcdu-label');
        const toggleEl = module.querySelector('.mcdu-toggle');

        if (mcdu.status === 'empty') {
            labelEl.textContent = 'OPEN';
            toggleEl.style.display = 'none';
        } else {
            labelEl.textContent = `mCDU ${index + 1}`;
            toggleEl.style.display = '';
            toggleEl.classList.remove('off', 'fail');
            if (mcdu.status === 'bad') {
                toggleEl.textContent = 'FAIL';
                toggleEl.classList.add('fail');
            } else if (mcdu.enabled) {
                toggleEl.textContent = 'ON';
            } else {
                toggleEl.textContent = 'OFF';
                toggleEl.classList.add('off');
            }
        }

        module.draggable = mcdu.status !== 'empty';
        module.title = mcdu.status === 'empty'
            ? 'Empty slot: drag a new mCDU here'
            : `Left-click to select for removal; use the ON/OFF toggle to switch`;
    });
}

function renderServerRack(rackNormalPower, rackHasPower, coolingHealthy, rackMtsSourceLive) {
    let rackSurviving = rackHasPower && !state.rackFailed;

    serverRackEl.classList.toggle('online', rackSurviving && rackNormalPower);
    serverRackEl.classList.toggle('battery', rackSurviving && !rackNormalPower);
    serverRackEl.classList.toggle('failed', state.rackFailed);
    rackFailureOverlay.setAttribute('aria-hidden', state.rackFailed ? 'false' : 'true');

    if (state.rackFailed) {
        serverRackStatusTxt.innerText = 'RACK FAILED';
    } else if (rackNormalPower) {
        serverRackStatusTxt.innerText = 'NORMAL POWER';
    } else if (rackMtsSourceLive && state.joltStatus === 'bad') {
        serverRackStatusTxt.innerText = rackHasPower ? 'JOLT FAILED' : 'JOLT FAILED OFF';
    } else if (rackMtsSourceLive && state.joltStatus === 'empty') {
        serverRackStatusTxt.innerText = 'JOLT REMOVED';
    } else if (rackHasPower) {
        serverRackStatusTxt.innerText = 'BATTERY POWER';
    } else {
        serverRackStatusTxt.innerText = 'OFFLINE';
    }

    if (state.rackFailed) {
        serverRackCoolingStatusTxt.innerText = '85F FAILURE';
    } else if (coolingHealthy) {
        serverRackCoolingStatusTxt.innerText = `SUPPLY ${Math.round(state.rackSupplyTemp)}F`;
    } else if (rackHasPower) {
        serverRackCoolingStatusTxt.innerText = `RISING ${Math.round(state.rackSupplyTemp)}F`;
    } else {
        serverRackCoolingStatusTxt.innerText = 'NO HEAT LOAD';
    }

    joltEl.classList.remove('good', 'bad', 'empty');
    joltEl.classList.add(state.joltStatus);
    joltEl.draggable = state.joltStatus !== 'empty';
    joltEl.title = state.joltStatus === 'bad'
        ? 'Failed Jolt: shut down the rack, then drag to Removed Rack Parts'
        : state.joltStatus === 'empty'
            ? 'Empty Jolt slot: install a replacement while the rack is shut down'
            : 'Jolt contains the rack rectifiers';

    rectifierModules.forEach(module => {
        module.classList.toggle('live', state.joltStatus === 'good' && rackSurviving && rackNormalPower);
        module.classList.toggle('off', state.joltStatus === 'good' && !rackNormalPower);
        module.classList.toggle('bad', state.joltStatus === 'bad');
    });

    serverTrays.forEach(tray => {
        tray.classList.toggle('live', rackSurviving);
    });

    rackBatteryTrayEl.classList.remove('good', 'bad', 'empty');
    rackBatteryTrayEl.classList.add(state.rackBatteryTrayStatus);
    rackBatteryTrayEl.draggable = state.rackBatteryTrayStatus !== 'empty';
    rackBatteryTrayEl.title = state.rackBatteryTrayStatus === 'bad'
        ? 'Failed Battery Tray: replace while normal Jolt/rectifier power is live'
        : state.rackBatteryTrayStatus === 'empty'
            ? 'Empty Battery Tray slot: install a new tray while on normal Jolt/rectifier power'
            : 'Battery Tray can be serviced while rack is on normal Jolt/rectifier power';

    rackBatteryModules.forEach((module, index) => {
        const status = state.rackBatteryTrayStatus === 'empty' ? 'empty' : state.rackBatteries[index];
        module.classList.remove('good', 'bad', 'empty');
        module.classList.add(status);
        module.innerText = status === 'empty' ? 'OPEN' : `B${index + 1}`;
        module.draggable = status !== 'empty';
        module.title = status === 'bad'
            ? 'Failed rack battery: hot-swap while normal Jolt/rectifier power is live'
            : status === 'empty'
                ? 'Empty rack battery slot'
                : 'Rack battery installed';
    });

    if (state.rackBatteryTrayStatus === 'bad') {
        rackBatteryTxt.innerText = 'BATTERY TRAY BAD';
        rackTrayOutputToggleEl.style.display = 'none';
    } else if (state.rackBatteryTrayStatus === 'empty') {
        rackBatteryTxt.innerText = 'BATTERY TRAY OPEN';
        rackTrayOutputToggleEl.style.display = 'none';
    } else {
        const outputOn = state.rackBatteryTrayOutputEnabled;
        rackTrayOutputToggleEl.style.display = '';
        rackTrayOutputToggleEl.textContent = outputOn ? 'ON' : 'OFF';
        rackTrayOutputToggleEl.classList.toggle('off', !outputOn);
        rackBatteryTxt.innerText = outputOn
            ? `BATTERY ${getGoodRackBatteryCount()}/5 ${state.rackBatterySeconds}s`
            : `BATTERY ${getGoodRackBatteryCount()}/5 OUTPUT OFF`;
    }
}

function renderThermalState(rackHasPower, coolingHealthy, cduHasPower) {
    const processSupplyTemp = 70;
    const rackSupplyTemp = Math.round(state.rackSupplyTemp);
    const rackReturnTemp = rackHasPower ? Math.min(95, rackSupplyTemp + 15) : processSupplyTemp;
    const processReturnTemp = cduHasPower && rackHasPower && coolingHealthy ? Math.max(85, rackReturnTemp) : processSupplyTemp;

    rackReturnTempTxt.innerText = `${rackReturnTemp}F`;
    rackSupplyTempTxt.innerText = `${rackSupplyTemp}F`;
    processSupplyTempTxt.innerText = `${processSupplyTemp}F`;
    processReturnTempTxt.innerText = `${processReturnTemp}F`;
    cduRackHxTempTxt.innerText = `${rackReturnTemp}F`;
    cduPumpTempTxt.innerText = `${rackSupplyTemp}F`;
    cduProcessHxTempTxt.innerText = `${processSupplyTemp}F to ${processReturnTemp}F`;
}

function toggleLineState(element, isLive) {
    if (isLive) {
        element.classList.add('live');
    } else {
        element.classList.remove('live');
    }
}

function toggleLiquidState(element, coolingHealthy, rackHasPower) {
    element.classList.toggle('live', coolingHealthy);
    element.classList.toggle('warning', !coolingHealthy && rackHasPower && !state.rackFailed);
}

// Scenario definitions live in scenarios.js


// Run baseline pass
updateSystem();

setInterval(() => {
    const upperBusLive = state.upperBusLive;
    const lowerBusLive = state.lowerBusLive;
    const upperFeederLive = upperBusLive && state.upperDisconnectClosed;
    const lowerFeederLive = lowerBusLive && state.lowerDisconnectClosed;
    const rackUpperFeederLive = upperBusLive && state.rackUpperDisconnectClosed;
    const rackLowerFeederLive = lowerBusLive && state.rackLowerDisconnectClosed;
    const upsInputHasPower = (state.mtsPosition === 'UPPER' && upperFeederLive) ||
                             (state.mtsPosition === 'LOWER' && lowerFeederLive);
    const rackMtsSourceLive = (state.rackMtsPosition === 'UPPER' && rackUpperFeederLive) ||
                              (state.rackMtsPosition === 'LOWER' && rackLowerFeederLive);
    const rackNormalPower = rackMtsSourceLive;

    if (upsInputHasPower) {
        state.upsBatterySeconds = getMaxBatterySeconds();
    } else if (state.upsOutputClosed && state.upsBatterySeconds > 0) {
        state.upsBatterySeconds -= 1;
    }

    if (rackNormalPower) {
        state.rackBatterySeconds = getMaxRackBatterySeconds();
    } else if (state.rackBatteryTrayOutputEnabled && state.rackBatterySeconds > 0) {
        state.rackBatterySeconds -= 1;
    }

    const rackHasPower = rackNormalPower || (state.rackBatteryTrayOutputEnabled && state.rackBatterySeconds > 0);
    const bypassUpperFeederLive = upperBusLive && state.bypassUpperDisconnectClosed;
    const bypassLowerFeederLive = lowerBusLive && state.bypassLowerDisconnectClosed;
    const bypassMtsHasPower = (state.bypassMtsPosition === 'UPPER' && bypassUpperFeederLive) ||
                              (state.bypassMtsPosition === 'LOWER' && bypassLowerFeederLive);
    const upsHasPower = state.upsOutputClosed && (upsInputHasPower || state.upsBatterySeconds > 0);
    const cduInputHasPower = (state.outputMtsPosition === 'UPS' && upsHasPower) ||
                             (state.outputMtsPosition === 'BYPASS' && bypassMtsHasPower);
    const coolingHealthy = isCoolingHealthy(cduInputHasPower);

    if (!state.rackFailed) {
        if (rackHasPower && !coolingHealthy) {
            state.rackSupplyTemp = Math.min(85, state.rackSupplyTemp + 1);
            if (state.rackSupplyTemp >= 85) {
                triggerRackFailure();
            }
        } else if (coolingHealthy || !rackHasPower) {
            state.rackSupplyTemp = Math.max(70, state.rackSupplyTemp - 2);
        }
    }

    updateSystem();
}, 1000);
