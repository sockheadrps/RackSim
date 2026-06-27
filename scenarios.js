// ===== SIMPLE SCENARIOS =====

const simpleScenarioBattery = {
    id: 'simple-battery',
    name: 'UPS Battery',
    phases: 1,
    setup(data, s) {
        const idx = s.batteries.findIndex(b => b === 'good');
        if (idx !== -1) { s.batteries[idx] = 'bad'; data.badIdx = idx; }
    },
    getPhaseDesc() {
        return 'A UPS battery has failed and needs to be replaced.';
    },
    getPhaseSteps() {
        return 'No power changes needed — UPS batteries can be hot-swapped while the UPS is running.\n\n1. Go to the UPS Spares tab.\n2. Left-click the failed battery in the UPS to select it.\n3. Right-click to remove it to the bin.\n4. Drag a new Battery from spares into the empty slot.';
    },
    onEvent() { return null; },
    completeCheck(phase, data, s) {
        const bad = s.batteries.filter(b => b === 'bad').length;
        if (bad > 0) return { pass: false, message: `${bad} bad UPS battery slot(s) still installed. Remove the bad battery and install a new one from spares.` };
        return { pass: true, message: 'UPS battery replaced successfully. All battery slots are healthy.' };
    }
};

const simpleScenarioMcdu = {
    id: 'simple-mcdu',
    name: 'mCDU Failure',
    phases: 1,
    setup(data, s) {
        const good = s.mcdus.map((m, i) => m.status === 'good' ? i : -1).filter(i => i >= 0);
        const t = good[Math.floor(Math.random() * good.length)];
        s.mcdus[t].status = 'bad';
        s.mcdus[t].enabled = false;
        data.badMcduIndex = t;
    },
    getPhaseDesc(phase, data) {
        return `mCDU ${data.badMcduIndex + 1} has failed. The CDU is still cooling adequately with 5 of 6 mCDUs active.`;
    },
    getPhaseSteps() {
        return 'No power changes needed — mCDUs can be hot-swapped.\n\n1. Go to the mCDU Spares tab.\n2. Left-click the failed mCDU to select it.\n3. Right-click to remove it.\n4. Drag a new mCDU from spares into the empty slot.';
    },
    onEvent() { return null; },
    completeCheck(phase, data, s) {
        const bad = s.mcdus.filter(m => m.status === 'bad').length;
        const active = s.mcdus.filter(m => m.status === 'good' && m.enabled).length;
        const fails = [];
        if (bad > 0) fails.push(`${bad} failed mCDU(s) still installed.`);
        if (active < 5) fails.push(`Only ${active}/6 mCDUs active. At least 5 required for N+1 cooling.`);
        if (fails.length > 0) return { pass: false, message: fails.join('\n\n') };
        return { pass: true, message: `mCDU ${data.badMcduIndex + 1} replaced successfully. CDU running at full N+1 cooling capacity.` };
    }
};

const simpleScenarioJolt = {
    id: 'simple-jolt',
    name: 'Jolt Replacement',
    phases: 1,
    setup(data, s) {
        s.joltStatus = 'bad';
        data.powerdownRequested = false;
        data.joltRemovedWithTrayOn = false;
    },
    getPhaseDesc() {
        return 'The Jolt is no longer communicating on the network and needs to be replaced. The rack must be formally shut down before the Jolt can be safely removed.';
    },
    getPhaseSteps() {
        return '1. Submit a Rack Powerdown Request.\n2. Disable the Battery Tray output.\n3. Switch the RACK MTS to a dead source (or open a rack disconnect).\n4. Left-click the Jolt to select it, right-click to remove it.\n5. Drag the spare Jolt from the Rack Spares tab into the empty slot.\n6. Restore the RACK MTS and Battery Tray output.';
    },
    onEvent(event, evData, phase, data) {
        if (event === 'powerdown-requested') { data.powerdownRequested = true; }
        if (event === 'rack-power-loss' && !data.powerdownRequested) {
            return { fail: true, reason: 'The rack lost power without an approved Rack Powerdown Request. Submit the request before shutting down the rack.' };
        }
        if (event === 'jolt-removed') {
            if (evData.rackHasMtsPower) {
                return { fail: true, reason: 'The Jolt was removed while the Rack MTS had live voltage at the Jolt terminals. Switch the RACK MTS to OFF or open the rack disconnect before removing the Jolt.' };
            }
            if (evData.trayOutputEnabled) data.joltRemovedWithTrayOn = true;
        }
        return null;
    },
    completeCheck(phase, data, s) {
        if (s.joltStatus !== 'good') return { pass: false, message: 'The Jolt has not been replaced. Install the spare Jolt.' };
        if (!data.powerdownRequested) return { pass: false, message: 'A Rack Powerdown Request was never submitted. This is required before any rack powerdown.' };
        if (data.joltRemovedWithTrayOn) {
            return { pass: true, partial: true, message: 'Jolt replaced successfully, but a procedural note:\n\nThe Battery Tray output was still enabled when the Jolt was removed. Correct procedure requires disabling the Battery Tray output first to ensure the rack is fully de-energized before Jolt removal.' };
        }
        return { pass: true, message: 'Jolt replaced successfully. Rack Powerdown Request submitted, Battery Tray disabled before removal, and normal power restored.' };
    }
};

const simpleScenarioRackBattery = {
    id: 'simple-rack-battery',
    name: 'Rack Battery',
    phases: 1,
    setup(data, s) {
        if (s.rackBatteryTrayStatus !== 'good') {
            s.rackBatteryTrayStatus = 'good';
            s.rackBatteries = ['good', 'good', 'good', 'good', 'good'];
            s.rackBatterySeconds = getMaxRackBatterySeconds();
        }
        const idx = s.rackBatteries.findIndex(b => b === 'good');
        if (idx !== -1) { s.rackBatteries[idx] = 'bad'; data.badIdx = idx; }
    },
    getPhaseDesc() {
        return 'A rack battery is no longer holding charge and needs to be replaced.';
    },
    getPhaseSteps() {
        return 'No power changes needed — rack batteries can be hot-swapped while the rack is on normal Jolt/rectifier power.\n\n1. Go to the Rack Spares tab.\n2. Left-click the failed rack battery to select it.\n3. Right-click to remove it.\n4. Drag a new Battery from spares into the empty slot.';
    },
    onEvent() { return null; },
    completeCheck(phase, data, s) {
        const bad = s.rackBatteries ? s.rackBatteries.filter(b => b === 'bad').length : 0;
        if (bad > 0) return { pass: false, message: `${bad} bad rack battery slot(s) still installed. Remove and replace all bad batteries.` };
        return { pass: true, message: 'Rack battery replaced successfully. All rack battery slots are healthy.' };
    }
};

const simpleScenarioBatteryTray = {
    id: 'simple-battery-tray',
    name: 'Battery Tray',
    phases: 1,
    setup(data, s) {
        s.rackBatteryTrayStatus = 'bad';
        s.rackBatteries = ['bad', 'bad', 'bad', 'bad', 'bad'];
        s.rackBatterySeconds = 0;
    },
    getPhaseDesc() {
        return "The Rack Battery Tray's connection to the Rack busbar is experiencing high resistance and needs to be replaced.";
    },
    getPhaseSteps() {
        return 'No power changes needed — the tray can be swapped while on normal Jolt/rectifier power.\n\n1. Go to the Rack Spares tab.\n2. Left-click the Battery Tray to select it, then right-click to remove it.\n3. Drag the spare TRAY from spares into the empty slot.\n4. Fill the new tray with all 5 rack batteries from spares.';
    },
    onEvent() { return null; },
    completeCheck(phase, data, s) {
        const fails = [];
        if (s.rackBatteryTrayStatus !== 'good') fails.push('A new Battery Tray has not been installed. Remove the failed tray and install a spare.');
        const good = s.rackBatteries ? s.rackBatteries.filter(b => b === 'good').length : 0;
        if (s.rackBatteryTrayStatus === 'good' && good < 5) fails.push(`Only ${good}/5 rack batteries installed. Fill the new tray completely.`);
        if (fails.length > 0) return { pass: false, message: fails.join('\n\n') };
        return { pass: true, message: 'Battery Tray replaced and filled with 5 rack batteries. Full backup power redundancy restored.' };
    }
};

// ===== COMPLEX SCENARIOS =====

const scenario1 = {
    id: 1,
    name: 'Bus Maintenance',
    phases: 2,
    setup(data, s) {
        data.targetBus = Math.random() < 0.5 ? 1 : 2;
    },
    getPhaseDesc(phase, data) {
        const bus = data.targetBus;
        if (phase === 1) {
            return `The electrical team needs to perform maintenance on Bus ${bus}. Prepare the system so Bus ${bus} can be safely de-energized without interrupting CDU or rack power.`;
        }
        return `Bus ${data.targetBus} maintenance is complete. Restore the system to the standard Bus 1 preferred configuration.`;
    },
    getPhaseSteps(phase, data) {
        const bus = data.targetBus;
        const other = bus === 1 ? 2 : 1;
        const otherDiscs = other === 1 ? '1, 3, 5' : '2, 4, 6';
        if (phase === 1) {
            return `1. Switch INPUT MTS to Bus ${other}.\n2. Switch BYPASS MTS to Bus ${other}.\n3. Switch RACK MTS to Bus ${other}.\n4. Verify Bus ${other} disconnects are closed (DISC ${otherDiscs}).\n5. Click Scenario Complete — the system will de-energize Bus ${bus} to verify your setup.`;
        }
        return `1. Re-energize Bus ${bus} (toggle Bus ${bus} on the source panel).\n2. Switch INPUT MTS to Bus 1.\n3. Switch BYPASS MTS to Bus 1.\n4. Switch RACK MTS to Bus 1.\n5. Set OUTPUT MTS to UPS.\n6. Close Bus 1 disconnects (DISC 1, 3, 5).`;
    },
    onEvent(event, evData, phase, data, s) {
        return null;
    },
    completeCheck(phase, data, s) {
        if (phase === 1) {
            const bus = data.targetBus;
            if (bus === 1) s.upperBusLive = false;
            else s.lowerBusLive = false;

            const prevExpected = rackShutdownExpected;
            rackShutdownExpected = true;
            powerLossModalShown = true;

            const uBus = s.upperBusLive;
            const lBus = s.lowerBusLive;
            const uFeed = uBus && s.upperDisconnectClosed;
            const lFeed = lBus && s.lowerDisconnectClosed;
            const buFeed = uBus && s.bypassUpperDisconnectClosed;
            const blFeed = lBus && s.bypassLowerDisconnectClosed;
            const ruFeed = uBus && s.rackUpperDisconnectClosed;
            const rlFeed = lBus && s.rackLowerDisconnectClosed;

            const upsAC = (s.mtsPosition === 'UPPER' && uFeed) || (s.mtsPosition === 'LOWER' && lFeed);
            const upsLive = s.upsOutputClosed && upsAC;
            const bypLive = (s.bypassMtsPosition === 'UPPER' && buFeed) || (s.bypassMtsPosition === 'LOWER' && blFeed);
            const cduOK = (s.outputMtsPosition === 'UPS' && upsLive) || (s.outputMtsPosition === 'BYPASS' && bypLive);

            const rackMtsLive = (s.rackMtsPosition === 'UPPER' && ruFeed) || (s.rackMtsPosition === 'LOWER' && rlFeed);
            const rackOK = rackMtsLive && s.joltStatus === 'good';

            rackShutdownExpected = prevExpected;
            powerLossModalShown = false;

            if (!cduOK) {
                let why = s.outputMtsPosition === 'UPS'
                    ? `The INPUT MTS was still sourcing from Bus ${bus}; switch it to Bus ${bus === 1 ? 2 : 1}.`
                    : s.outputMtsPosition === 'BYPASS'
                        ? `The BYPASS MTS was still sourcing from Bus ${bus}; switch it to Bus ${bus === 1 ? 2 : 1}.`
                        : 'The OUTPUT MTS had no live source after Bus de-energization.';
                return { pass: false, message: `CDU lost power when Bus ${bus} was de-energized. ${why}` };
            }
            if (!rackOK) {
                return { pass: false, message: `The Server Rack lost normal power when Bus ${bus} was de-energized. The RACK MTS was still sourcing from Bus ${bus}. Switch the RACK MTS to Bus ${bus === 1 ? 2 : 1} before the bus goes out of service.` };
            }
            return { pass: true };
        }

        const fails = [];
        if (!s.upperBusLive) fails.push('Bus 1 is not energized');
        if (s.mtsPosition !== 'UPPER') fails.push('INPUT MTS is not on Bus 1');
        if (s.bypassMtsPosition !== 'UPPER') fails.push('BYPASS MTS is not on Bus 1');
        if (s.outputMtsPosition !== 'UPS') fails.push('OUTPUT MTS is not set to UPS');
        if (s.rackMtsPosition !== 'UPPER') fails.push('RACK MTS is not on Bus 1');
        if (!s.upperDisconnectClosed) fails.push('DISC 1 (Bus 1 → UPS input) is open');
        if (!s.bypassUpperDisconnectClosed) fails.push('DISC 3 (Bus 1 → Bypass) is open');
        if (!s.rackUpperDisconnectClosed) fails.push('DISC 5 (Bus 1 → Rack) is open');

        if (fails.length > 0) {
            return { pass: false, message: 'Bus 1 preferred configuration not restored:\n• ' + fails.join('\n• ') };
        }
        return { pass: true, message: `Bus ${data.targetBus} maintenance completed. All equipment restored to Bus 1 preferred configuration with full redundancy.` };
    }
};

const scenario2 = {
    id: 2,
    name: 'mCDU Replacement',
    phases: 1,
    setup(data, s) {
        const good = s.mcdus.map((m, i) => m.status === 'good' ? i : -1).filter(i => i >= 0);
        const t = good[Math.floor(Math.random() * good.length)];
        s.mcdus[t].status = 'bad';
        s.mcdus[t].enabled = false;
        data.badMcduIndex = t;
    },
    getPhaseDesc(phase, data) {
        return `mCDU ${data.badMcduIndex + 1} is showing signs of failure and must be replaced. Rack power and cooling must remain uninterrupted throughout.`;
    },
    getPhaseSteps() {
        return 'mCDUs are hot-swappable — no power changes needed.\n\n1. Go to the mCDU Spares tab.\n2. Left-click the failed mCDU to select it.\n3. Right-click to remove it.\n4. Drag a new mCDU from spares into the empty slot.\n\nKeep at least 5 of 6 mCDUs active at all times to maintain N+1 cooling.';
    },
    onEvent(event, evData, phase, data, s) {
        if (event === 'rack-power-loss') {
            return { fail: true, reason: 'The rack lost power unexpectedly during the mCDU replacement. Rack power must remain continuous throughout this hot-swap procedure.' };
        }
        if (event === 'thermal-failure') {
            return { fail: true, reason: 'The rack overheated during mCDU replacement. N+1 cooling (at least 5 active mCDUs) must be maintained at all times.' };
        }
        return null;
    },
    completeCheck(phase, data, s) {
        const bad = s.mcdus.filter(m => m.status === 'bad').length;
        const active = s.mcdus.filter(m => m.status === 'good' && m.enabled).length;
        const fails = [];
        if (bad > 0) fails.push(`${bad} failed mCDU(s) still installed. Remove all bad units and install replacements.`);
        if (active < 5) fails.push(`Only ${active}/6 mCDUs active. N+1 redundancy requires at least 5.`);
        if (s.rackFailed) fails.push('The rack has a thermal failure that must be resolved first.');
        if (fails.length > 0) return { pass: false, message: fails.join('\n\n') };
        return { pass: true, message: `mCDU ${data.badMcduIndex + 1} successfully replaced. N+1 cooling redundancy restored with ${active}/6 active mCDUs.` };
    }
};

const scenario3 = {
    id: 3,
    name: 'Battery Tray Replacement',
    phases: 1,
    setup(data, s) {
        s.rackBatteryTrayStatus = 'bad';
        s.rackBatteries = ['bad', 'bad', 'bad', 'bad', 'bad'];
        s.rackBatterySeconds = 0;
    },
    getPhaseDesc(phase, data) {
        return 'The Battery Tray has stopped communicating with the network and must be replaced. Rack power must remain live throughout — no powerdown is needed or allowed.';
    },
    getPhaseSteps() {
        return '1. Go to the Rack Spares tab.\n2. Left-click the Battery Tray to select it, right-click to remove it.\n3. Drag the spare TRAY from spares into the empty slot.\n4. Fill the new tray with all 5 rack batteries from spares.';
    },
    onEvent(event, evData, phase, data, s) {
        if (event === 'rack-power-loss') {
            return { fail: true, reason: 'The rack lost power during Battery Tray replacement. The tray must be swapped while normal Jolt/rectifier power is continuously maintained — no rack powerdown is needed or allowed.' };
        }
        return null;
    },
    completeCheck(phase, data, s) {
        const fails = [];
        if (s.rackBatteryTrayStatus !== 'good') fails.push('A new Battery Tray has not been installed. Remove the failed tray and install a spare.');
        const goodBatts = s.rackBatteries ? s.rackBatteries.filter(b => b === 'good').length : 0;
        if (s.rackBatteryTrayStatus === 'good' && goodBatts < 5) fails.push(`Only ${goodBatts}/5 rack batteries installed. Fill the new tray completely.`);
        if (s.rackFailed) fails.push('The rack has experienced a failure. Resolve it before completing the scenario.');
        if (fails.length > 0) return { pass: false, message: fails.join('\n\n') };
        return { pass: true, message: 'Battery Tray successfully replaced and filled with 5 rack batteries. Full backup power redundancy restored.' };
    }
};

const scenario4 = {
    id: 4,
    name: 'Jolt Replacement',
    phases: 1,
    setup(data, s) {
        s.joltStatus = 'bad';
        data.powerdownRequested = false;
        data.joltRemovedWithTrayOn = false;
    },
    getPhaseDesc(phase, data) {
        return 'The Jolt is intermittently failing and must be replaced. The replacement takes longer than the batteries can sustain the rack, so a formal rack shutdown is required.';
    },
    getPhaseSteps() {
        return '1. Submit a Rack Powerdown Request.\n2. Disable the Battery Tray output.\n3. Switch the RACK MTS to a dead source (or open a rack disconnect).\n4. Left-click the Jolt to select it, right-click to remove it.\n5. Drag the spare Jolt from the Rack Spares tab into the empty slot.\n6. Restore RACK MTS and Battery Tray output.';
    },
    onEvent(event, evData, phase, data, s) {
        if (event === 'powerdown-requested') {
            data.powerdownRequested = true;
        }
        if (event === 'rack-power-loss') {
            if (!data.powerdownRequested) {
                return { fail: true, reason: 'The rack lost power without an approved Rack Powerdown Request. Always submit a request and receive approval before shutting down the rack.' };
            }
        }
        if (event === 'jolt-removed') {
            if (evData.rackHasMtsPower) {
                return { fail: true, reason: 'The Jolt was removed while the Rack MTS still had live voltage at the Jolt input terminals. Open the rack disconnect (DISC 5 or 6) or switch the RACK MTS to OFF before removing the Jolt to ensure a safe work environment.' };
            }
            if (evData.trayOutputEnabled) {
                data.joltRemovedWithTrayOn = true;
            }
        }
        return null;
    },
    completeCheck(phase, data, s) {
        if (s.joltStatus !== 'good') {
            return { pass: false, message: 'The Jolt has not been replaced. Install the spare Jolt to complete the procedure.' };
        }
        if (!data.powerdownRequested) {
            return { pass: false, message: 'A Rack Powerdown Request was never submitted. The formal request is required procedure before any rack powerdown.' };
        }
        if (data.joltRemovedWithTrayOn) {
            return {
                pass: true,
                partial: true,
                message: 'Jolt replaced successfully, but a procedural note:\n\nThe Battery Tray output was still enabled when the Jolt was removed. Although the swap succeeded, correct procedure requires disabling the Battery Tray output before removing the Jolt — ensuring the rack is fully de-energized and electrically safe during the replacement.'
            };
        }
        return { pass: true, message: 'Jolt replacement completed correctly. Rack Powerdown Request submitted, Battery Tray output disabled before removal, and the rack restored to normal Jolt/rectifier power.' };
    }
};

const scenario5 = {
    id: 5,
    name: 'UPS Recall',
    phases: 1,
    setup(data, s) {
        data.powerdownCount = 0;
        data.powerdownCountAtBypass = 0;
        data.upsReplaced = false;
        data.bypassedAfterApproval = false;
        data.returnedToUpsAfterApproval = false;
        data.currentlyBypassed = s.outputMtsPosition === 'BYPASS';
    },
    getPhaseDesc(phase, data) {
        return 'The UPS has a manufacturer recall and must be replaced. The CDU must be on BYPASS power before the UPS can be safely swapped. Each MTS switchover requires its own approved Rack Powerdown Request.';
    },
    getPhaseSteps() {
        return 'First switchover (UPS → BYPASS):\n1. Submit Rack Powerdown Request #1.\n2. Switch OUTPUT MTS to BYPASS.\n\nUPS swap:\n3. Click REPLACE UPS in the UPS Spares tab.\n\nReturn to UPS:\n4. Submit Rack Powerdown Request #2.\n5. Switch OUTPUT MTS back to UPS.';
    },
    onEvent(event, evData, phase, data, s) {
        if (event === 'powerdown-requested') {
            data.powerdownCount++;
        }
        if (event === 'output-mts-changed') {
            if (evData.to === 'BYPASS') {
                data.currentlyBypassed = true;
                if (!evData.wasApproved) {
                    return { fail: true, reason: 'The OUTPUT MTS was switched to BYPASS without an approved Rack Powerdown Request. The break-before-make sequence causes a brief CDU power interruption, which requires prior written approval.' };
                }
                data.bypassedAfterApproval = true;
                data.powerdownCountAtBypass = data.powerdownCount;
            }
            if (evData.to === 'UPS') {
                data.currentlyBypassed = false;
                if (data.upsReplaced) {
                    const hadNewRequest = data.powerdownCount > data.powerdownCountAtBypass;
                    if (!evData.wasApproved || !hadNewRequest) {
                        return { fail: true, reason: 'The OUTPUT MTS was switched back to UPS without a new Rack Powerdown Request after the UPS was replaced. A separate second approval is required for the return switchover.' };
                    }
                    data.returnedToUpsAfterApproval = true;
                }
            }
        }
        if (event === 'ups-replaced') {
            if (!data.currentlyBypassed) {
                return { fail: true, reason: 'The UPS was replaced while the OUTPUT MTS was not in BYPASS mode. The CDU must be powered from BYPASS before the UPS can be safely swapped.' };
            }
            data.upsReplaced = true;
        }
        return null;
    },
    completeCheck(phase, data, s) {
        const fails = [];
        if (!data.upsReplaced) fails.push('The UPS has not been replaced. Click REPLACE UPS while in BYPASS mode.');
        if (s.outputMtsPosition !== 'UPS') fails.push('The OUTPUT MTS has not been returned to UPS mode.');
        if (data.powerdownCount < 2) fails.push(`Only ${data.powerdownCount}/2 Rack Powerdown Request(s) submitted. A request is required before each MTS switchover.`);
        if (!data.bypassedAfterApproval) fails.push('The OUTPUT MTS was never switched to BYPASS with an approved Rack Powerdown Request.');
        if (!data.returnedToUpsAfterApproval) fails.push('The return to UPS was not completed with a second (new) Rack Powerdown Request after UPS replacement.');
        if (fails.length > 0) return { pass: false, message: fails.join('\n\n') };
        return { pass: true, message: 'UPS recall procedure completed correctly. The first Rack Powerdown Request enabled the safe BYPASS switchover for UPS replacement. The second approved request enabled the return to UPS operation. System fully restored.' };
    }
};
