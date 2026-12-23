(() => {
  "use strict";

  const blipDuration = 0.045;
  const blipVolume = 0.18;
  const speakers = {
    margaret: { pitch: 680, type: "soft-square", cutoff: 2500, release: 0.028 },
    dixon: { pitch: 575, type: "soft-square", cutoff: 2100, vibrato: 12 },
    hale: { pitch: 210, type: "sine", trim: 0.55, breath: 0.09 },
    "mrs-hale": { pitch: 366, type: "sine", trim: 0.48, breath: 0.15 },
    donaldson: { pitch: 325, type: "soft-square", cutoff: 1600 },
    fanny: { pitch: 785, type: "square", cutoff: 3800, bounce: 85 },
    "mrs-thornton": { pitch: 415, type: "square", cutoff: 2100, release: 0.012 },
    thornton: { pitch: 265, type: "square", cutoff: 1700, release: 0.016 },
    gatekeeper: { pitch: 360, type: "sine", cutoff: 540 },
    boucher: { pitch: 170, type: "square", cutoff: 880, breath: 0.15 },
    bessy: { pitch: 470, type: "sine", trim: 0.72, breath: 0.07 },
    higgins: { pitch: 235, type: "soft-square", cutoff: 1470 }
  };
  let context;
  let output;
  let softSquare;
  let noiseBuffer;
  let enabled = true;

  async function unlock() {
    if (!enabled) return false;
    const AudioContext = window.AudioContext ?? window.webkitAudioContext;
    if (!AudioContext) return false;

    try {
      if (!context || context.state === "closed") {
        context = new AudioContext();
        output = context.createGain();
        output.gain.value = 1;
        output.connect(context.destination);
        softSquare = null;
        noiseBuffer = null;
      }
      if (context.state !== "running") await context.resume();
      return enabled && context.state === "running";
    } catch {
      return false;
    }
  }

  function setEnabled(value) {
    enabled = Boolean(value);
    if (output) output.gain.setValueAtTime(enabled ? 1 : 0, context.currentTime);
  }

  function shape(time, duration, peak, attack, release) {
    const envelope = context.createGain();
    envelope.gain.setValueAtTime(0, time);
    envelope.gain.linearRampToValueAtTime(peak, time + attack);
    envelope.gain.setValueAtTime(peak, time + duration - release);
    envelope.gain.linearRampToValueAtTime(0, time + duration);
    envelope.connect(output);
    return envelope;
  }

  function oscillatorFor(type) {
    const oscillator = context.createOscillator();
    if (type === "soft-square") {
      softSquare ??= context.createPeriodicWave(
        new Float32Array(8),
        Float32Array.of(0, 1, 0, 0.18, 0, 0.07, 0, 0.03)
      );
      oscillator.setPeriodicWave(softSquare);
    } else {
      oscillator.type = type;
    }
    return oscillator;
  }

  function tone(profile, time, duration, volume) {
    const oscillator = oscillatorFor(profile.type);
    const attack = profile.attack ?? 0.004;
    const release = profile.release ?? 0.023;
    const envelope = shape(time, duration, volume, attack, release);
    const end = time + duration;
    const filter = profile.cutoff ? context.createBiquadFilter() : null;

    oscillator.frequency.setValueAtTime(profile.pitch, time);
    if (profile.bounce) {
      oscillator.frequency.linearRampToValueAtTime(profile.pitch + profile.bounce, time + 0.011);
      oscillator.frequency.linearRampToValueAtTime(profile.pitch, end);
    } else if (profile.vibrato) {
      oscillator.frequency.linearRampToValueAtTime(profile.pitch + profile.vibrato, time + 0.01);
      oscillator.frequency.linearRampToValueAtTime(profile.pitch - profile.vibrato, time + 0.03);
      oscillator.frequency.linearRampToValueAtTime(profile.pitch, end);
    } else if (profile.endPitch) {
      oscillator.frequency.exponentialRampToValueAtTime(profile.endPitch, end);
    }

    if (filter) {
      filter.type = "lowpass";
      filter.frequency.value = profile.cutoff;
      filter.Q.value = 0.25;
      oscillator.connect(filter);
      filter.connect(envelope);
    } else {
      oscillator.connect(envelope);
    }

    oscillator.onended = () => {
      oscillator.disconnect();
      filter?.disconnect();
      envelope.disconnect();
    };
    oscillator.start(time);
    oscillator.stop(end);
  }

  function getNoise() {
    if (noiseBuffer) return noiseBuffer;
    noiseBuffer = context.createBuffer(1, context.sampleRate, context.sampleRate);
    const samples = noiseBuffer.getChannelData(0);
    for (let index = 0; index < samples.length; index += 1) {
      samples[index] = Math.random() * 2 - 1;
    }
    return noiseBuffer;
  }

  function noise({ time, duration, peak, pitch, endPitch, attack = 0.005, release = 0.022 }) {
    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const envelope = shape(time, duration, peak, attack, release);
    source.buffer = getNoise();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(pitch, time);
    if (endPitch) filter.frequency.exponentialRampToValueAtTime(endPitch, time + duration);
    filter.Q.value = 0.62;
    source.connect(filter);
    filter.connect(envelope);
    source.onended = () => {
      source.disconnect();
      filter.disconnect();
      envelope.disconnect();
    };
    const offset = Math.random() * (source.buffer.duration - duration);
    source.start(time, offset, duration);
  }

  function letter(speaker, character, delivery) {
    if (!enabled || context?.state !== "running") return;
    if (typeof character !== "string" || !/[^\p{P}\p{Z}\p{C}\s]/u.test(character)) return;
    const time = context.currentTime;
    if (speaker === "crowd") {
      noise({ time, duration: blipDuration, peak: blipVolume * 0.78, pitch: 250 });
      noise({ time: time + 0.008, duration: 0.037, peak: blipVolume * 0.22, pitch: 410 });
      return;
    }
    const key = speaker === "dixon-worried" ? "dixon" : speaker;
    if (!Object.hasOwn(speakers, key)) return;
    const voice = speakers[key];
    const worried = speaker === "dixon-worried" || (speaker === "dixon" && delivery === "worried");
    const profile = worried ? { ...voice, pitch: voice.pitch + 65, vibrato: 17 } : voice;
    const volume = blipVolume * (profile.trim ?? 1);
    const breath = profile.breath ?? 0;
    tone(profile, time, blipDuration, volume * (1 - breath));
    if (breath) noise({ time, duration: blipDuration, peak: volume * breath, pitch: 540 });
  }

  function inner() {
    if (!enabled || context?.state !== "running") return;
    tone({ type: "sine", pitch: 66, endPitch: 42, attack: 0.011, release: 0.14 },
      context.currentTime, 0.17, 0.105);
  }

  function turn() {
    if (!enabled || context?.state !== "running") return;
    noise({
      time: context.currentTime,
      duration: 0.18,
      peak: 0.055,
      pitch: 1700,
      endPitch: 520,
      attack: 0.021,
      release: 0.13
    });
  }

  function knock() {
    if (!enabled || context?.state !== "running") return;
    const time = context.currentTime;
    tone({type:"sine",pitch:125,endPitch:49,attack:.003,release:.21}, time, .26, .29);
    noise({time,duration:.2,peak:.27,pitch:670,endPitch:180,attack:.002,release:.17});
  }

  function cue(which) {
    if (!enabled || context?.state !== "running") return;
    const time=context.currentTime;
    if(which==="knock") return knock();
    if(which==="bolt"){
      noise({time,duration:.27,pitch:890,endPitch:1750,peak:.12,release:.04});
      for(const pitch of [441,909,1285]) tone({type:"sine",pitch,endPitch:pitch*.97,release:.15},time+.23,.17,.048);
    } else if(which==="leaves" || which==="wheels"){
      // A carriage rolls past Mrs Hale’s room, then gives way to the trees at Helstone.
      const wheels=which==="wheels";
      if(wheels){
        noise({time,duration:.94,peak:.065,pitch:172,endPitch:87,attack:.08,release:.73});
        for(let i=0;i<8;i++) noise({time:time+i*.12,duration:.11,peak:.064-i*.007,pitch:i%2?340:230,endPitch:110,release:.09});
      }
      for(let i=0;i<6;i++) noise({time:time+(wheels ? .52 : 0)+i*.16,duration:.42,peak:.028,pitch:2400+i*170,endPitch:1100,attack:.1,release:.27});
    } else if(which==="pebble") {
      for(const [i,offset] of [0,.16,.24].entries()) {
        noise({time:time+offset,duration:.047,pitch:2800,endPitch:990,peak:.15/(1+i)});
        tone({type:"sine",pitch:1000-100*i,endPitch:680,release:.051},time+offset,.063,.07/(1+i));
      }
    } else if(which==="footsteps") {
      for(let i=0;i<5;i++)noise({time:time+i*.205,duration:.16,peak:.082,pitch:207,endPitch:85,release:.11});
    }
  }
  window.GATES_EXPLORE_AUDIO = { unlock, letter, inner, turn, knock, cue, setEnabled };
})();
