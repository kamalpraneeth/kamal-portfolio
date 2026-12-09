// Lightweight zero-asset ambient spatial synthesizer (muted by default; user opt-in only)

let audioCtx: AudioContext | null = null;
let gainNode: GainNode | null = null;
let oscPrimary: OscillatorNode | null = null;
let oscHarmonic: OscillatorNode | null = null;

export function toggleAmbientAudio(enable: boolean): boolean {
  if (typeof window === 'undefined') return false;
  const AudioCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return false;

  if (!enable) {
    try {
      if (gainNode && audioCtx) {
        gainNode.gain.setTargetAtTime(0, audioCtx.currentTime, 0.12);
      }
      setTimeout(() => {
        oscPrimary?.stop();
        oscHarmonic?.stop();
        oscPrimary?.disconnect();
        oscHarmonic?.disconnect();
        gainNode?.disconnect();
        audioCtx?.close();
        oscPrimary = null;
        oscHarmonic = null;
        gainNode = null;
        audioCtx = null;
      }, 220);
    } catch {
      // Ignore cleanup errors
    }
    return false;
  }

  try {
    if (!audioCtx) {
      audioCtx = new AudioCtor();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const master = audioCtx.createGain();
    master.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.025, audioCtx.currentTime + 0.8);
    master.connect(audioCtx.destination);
    gainNode = master;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(260, audioCtx.currentTime);
    filter.connect(master);

    const o1 = audioCtx.createOscillator();
    o1.type = 'sine';
    o1.frequency.setValueAtTime(65.41, audioCtx.currentTime); // C2 warm subpad
    o1.connect(filter);
    o1.start();

    const o2 = audioCtx.createOscillator();
    o2.type = 'triangle';
    o2.frequency.setValueAtTime(98.0, audioCtx.currentTime); // G2 subtle fifth
    o2.connect(filter);
    o2.start();

    oscPrimary = o1;
    oscHarmonic = o2;
    return true;
  } catch {
    return false;
  }
}
