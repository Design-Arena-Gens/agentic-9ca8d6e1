"use client";
import { useEffect, useRef, useState } from 'react';
import { speak, stopSpeaking } from '@lib/tts';
import { startTanpura, stopTanpura, setTanpuraVolume } from '@lib/tanpura';
import type { Lang } from '@lib/i18n';

export default function AudioControls({ text, lang }: { text: string; lang: Lang }) {
  const [playing, setPlaying] = useState(false);
  const [tanpura, setTanpura] = useState(false);
  const [rate, setRate] = useState(1);
  const [vol, setVol] = useState(0.08);
  const lastText = useRef<string>('');

  useEffect(() => {
    return () => { stopSpeaking(); stopTanpura(); };
  }, []);

  function onPlay() {
    if (!text) return;
    stopSpeaking();
    speak(text, lang, rate);
    setPlaying(true);
  }
  function onStop() {
    stopSpeaking();
    setPlaying(false);
  }
  function toggleTanpura() {
    const next = !tanpura;
    setTanpura(next);
    if (next) startTanpura(vol); else stopTanpura();
  }
  function onRateChange(v: number) { setRate(v); }
  function onVolChange(v: number) { setVol(v); setTanpuraVolume(v); }

  useEffect(() => {
    if (lastText.current !== text && playing) {
      speak(text, lang, rate);
      lastText.current = text;
    }
  }, [text, playing, lang, rate]);

  return (
    <div className="controls">
      <button className="btn" onClick={onPlay}>?? Play</button>
      <button className="btn secondary" onClick={onStop}>? Stop</button>
      <button className="btn secondary" onClick={toggleTanpura}>{tanpura ? '?? Tanpura ON' : '?? Tanpura OFF'}</button>
      <label className="badge">Rate
        <input type="range" min={0.7} max={1.3} step={0.05} value={rate} onChange={e => onRateChange(parseFloat(e.target.value))} />
      </label>
      <label className="badge">Drone Vol
        <input type="range" min={0} max={0.2} step={0.01} value={vol} onChange={e => onVolChange(parseFloat(e.target.value))} />
      </label>
    </div>
  );
}
