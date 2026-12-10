/**
 * 纯 Web Audio API 合成的清新 8-bit 像素游戏音效引擎（零外部音频文件依赖）
 */
class PixelAudioEngine {
  private ctx: AudioContext | null = null;
  private enabled = true;
  private lastHoverAt = 0;

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    if (!this.ctx) {
      this.ctx = new Ctor();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => undefined);
    }
    return this.ctx;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (next) {
      this.playTone(660, 0.055, 'triangle', 0.06, 0);
    }
  }

  private playTone(
    freq: number,
    durationSec: number,
    type: OscillatorType,
    volume: number,
    delaySec = 0
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.01);
  }

  /** 鼠标悬停到像素物品时的清脆滴答音 */
  public playHoverTick(): void {
    const now = performance.now();
    if (now - this.lastHoverAt < 90) return;
    this.lastHoverAt = now;
    this.playTone(784, 0.04, 'triangle', 0.035, 0);
  }

  /** 点击桌上物品启动/跳转独立网站的双音阶游戏音 */
  public playLaunchPortal(): void {
    this.playTone(523.25, 0.075, 'square', 0.045, 0);
    this.playTone(783.99, 0.085, 'square', 0.045, 0.055);
    this.playTone(1046.5, 0.13, 'triangle', 0.055, 0.11);
  }

  /** 点击主角转身挥手时的欢快 3 音阶打招呼和弦 */
  public playCreatorGreet(): void {
    this.playTone(587.33, 0.07, 'triangle', 0.06, 0);
    this.playTone(739.99, 0.07, 'triangle', 0.06, 0.065);
    this.playTone(880, 0.14, 'triangle', 0.065, 0.13);
  }

  /** 主角转回工作的轻柔收尾音 */
  public playCreatorReturn(): void {
    this.playTone(659.25, 0.065, 'triangle', 0.045, 0);
    this.playTone(493.88, 0.09, 'triangle', 0.045, 0.06);
  }

  /** 点击窗户切换清晨/黄昏/夜灯的柔和和弦 */
  public playTimeSwitch(): void {
    this.playTone(440, 0.08, 'sine', 0.05, 0);
    this.playTone(659.25, 0.11, 'triangle', 0.05, 0.05);
  }

  /** RPG 对话框翻页清脆音 */
  public playDialogueNext(): void {
    this.playTone(698.46, 0.05, 'square', 0.03, 0);
    this.playTone(880, 0.065, 'triangle', 0.04, 0.04);
  }
}

export const pixelAudio = new PixelAudioEngine();
