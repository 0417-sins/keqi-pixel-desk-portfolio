import type { WorkId } from '../data/deskWorks';

/**
 * 纯 Web Audio API 合成的暗黑街机 16-bit 像素游戏音效引擎（零外部音频文件依赖）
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
      this.playTone(660, 0.055, 'square', 0.045, 0);
    }
  }

  private playTone(
    freq: number,
    durationSec: number,
    type: OscillatorType,
    volume: number,
    delaySec = 0,
    endFreq?: number
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), now + durationSec);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec + 0.015);
  }

  /** 鼠标悬停到 3D 体素物件时的清脆街机游标音 */
  public playHoverTick(): void {
    const now = performance.now();
    if (now - this.lastHoverAt < 85) return;
    this.lastHoverAt = now;
    this.playTone(880, 0.035, 'square', 0.025, 0);
  }

  /** 通用启动传送音 */
  public playLaunchPortal(): void {
    this.playTone(523.25, 0.075, 'square', 0.04, 0);
    this.playTone(783.99, 0.085, 'square', 0.04, 0.055);
    this.playTone(1046.5, 0.13, 'triangle', 0.05, 0.11);
  }

  /** 五大作品专属过场音效！ */
  public playWorkTransition(workId: WorkId): void {
    switch (workId) {
      case 'pickleball':
        // 街机球拍清脆抽球扣杀 + 破屏高速冲刺音
        this.playTone(320, 0.07, 'square', 0.055, 0, 920);
        this.playTone(659.25, 0.09, 'sawtooth', 0.04, 0.08);
        this.playTone(987.77, 0.12, 'square', 0.045, 0.16);
        this.playTone(1318.5, 0.22, 'triangle', 0.055, 0.25);
        break;
      case 'smart-remote':
        // 磁吸咔哒落位 + 高频红外数字脉冲波音
        this.playTone(220, 0.045, 'square', 0.06, 0, 140);
        this.playTone(1046.5, 0.06, 'sine', 0.05, 0.06);
        this.playTone(1396.9, 0.07, 'sine', 0.05, 0.13);
        this.playTone(1760, 0.18, 'triangle', 0.045, 0.21);
        break;
      case 'electronic-flower':
        // 空灵冰川水晶竖琴泛音琶音（萤火花粉升腾）
        this.playTone(523.25, 0.22, 'sine', 0.05, 0);
        this.playTone(659.25, 0.22, 'sine', 0.05, 0.08);
        this.playTone(783.99, 0.24, 'triangle', 0.05, 0.16);
        this.playTone(1174.66, 0.32, 'sine', 0.055, 0.24);
        break;
      case 'digital-twin':
        // 激光雷达扫描扫频 + 数字孪生锁定双音
        this.playTone(260, 0.26, 'sawtooth', 0.035, 0, 1180);
        this.playTone(880, 0.07, 'square', 0.04, 0.27);
        this.playTone(1318.5, 0.16, 'square', 0.045, 0.35);
        break;
      case 'ai-prompts':
        // 古典展馆鎏金钟琴和弦（画框像素抖动入画）
        this.playTone(440, 0.24, 'triangle', 0.05, 0);
        this.playTone(554.37, 0.24, 'triangle', 0.05, 0.07);
        this.playTone(659.25, 0.26, 'sine', 0.05, 0.14);
        this.playTone(880, 0.34, 'sine', 0.055, 0.22);
        break;
    }
  }

  /** 点击主角转身挥手时的欢快 3 音阶街机和弦 */
  public playCreatorGreet(): void {
    this.playTone(587.33, 0.07, 'square', 0.045, 0);
    this.playTone(739.99, 0.07, 'square', 0.045, 0.065);
    this.playTone(880, 0.14, 'triangle', 0.055, 0.13);
  }

  /** 主角转回工作的收尾音 */
  public playCreatorReturn(): void {
    this.playTone(659.25, 0.065, 'triangle', 0.04, 0);
    this.playTone(493.88, 0.09, 'triangle', 0.04, 0.06);
  }

  /** 点击夜窗切换霓虹光影和弦 */
  public playTimeSwitch(): void {
    this.playTone(440, 0.08, 'triangle', 0.045, 0);
    this.playTone(659.25, 0.12, 'sine', 0.05, 0.055);
  }

  /** RPG 对话框翻页清脆音 */
  public playDialogueNext(): void {
    this.playTone(698.46, 0.045, 'square', 0.03, 0);
    this.playTone(880, 0.065, 'triangle', 0.04, 0.04);
  }
}

export const pixelAudio = new PixelAudioEngine();
