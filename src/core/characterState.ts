/**
 * 书桌前创作者主角的 4 态转身挥手状态机
 * - idle-back: 背对镜头坐在书桌前敲键盘
 * - turning-to-front: 侧身转椅过渡帧（约 220ms）
 * - greeting-front: 正面微笑并挥手打招呼，底部弹出 RPG 自我介绍对话框
 * - turning-to-back: 结束对话后转回背对镜头（约 220ms）
 */
export type CharacterPhase =
  | 'idle-back'
  | 'turning-to-front'
  | 'greeting-front'
  | 'turning-to-back';

export interface CharacterMachineState {
  phase: CharacterPhase;
  phaseElapsedMs: number;
  dialogueIndex: number;
}

export const TURN_DURATION_MS = 220;

export function createInitialCharacterState(): CharacterMachineState {
  return {
    phase: 'idle-back',
    phaseElapsedMs: 0,
    dialogueIndex: 0,
  };
}

/** 点击主角时触发转身打招呼或收起对话转回工作状态 */
export function toggleCharacterGreeting(state: CharacterMachineState): CharacterMachineState {
  if (state.phase === 'idle-back' || state.phase === 'turning-to-back') {
    return {
      phase: 'turning-to-front',
      phaseElapsedMs: 0,
      dialogueIndex: 0,
    };
  }
  return {
    phase: 'turning-to-back',
    phaseElapsedMs: 0,
    dialogueIndex: 0,
  };
}

/** 强制让主角转回背坐工作状态（例如点击关闭对话框按钮） */
export function dismissCharacterGreeting(state: CharacterMachineState): CharacterMachineState {
  if (state.phase === 'idle-back' || state.phase === 'turning-to-back') {
    return state;
  }
  return {
    phase: 'turning-to-back',
    phaseElapsedMs: 0,
    dialogueIndex: 0,
  };
}

/** 推进对话页码；到达末页后自动优雅转回工作状态 */
export function advanceDialoguePage(
  state: CharacterMachineState,
  totalPages: number
): CharacterMachineState {
  if (state.phase !== 'greeting-front') return state;
  if (state.dialogueIndex + 1 < totalPages) {
    return {
      ...state,
      dialogueIndex: state.dialogueIndex + 1,
    };
  }
  return dismissCharacterGreeting(state);
}

/** 帧推进状态机计时器，在转身过渡完成后进入目标稳态 */
export function tickCharacterState(
  state: CharacterMachineState,
  dtMs: number
): CharacterMachineState {
  if (state.phase === 'turning-to-front') {
    const nextElapsed = state.phaseElapsedMs + dtMs;
    if (nextElapsed >= TURN_DURATION_MS) {
      return {
        phase: 'greeting-front',
        phaseElapsedMs: 0,
        dialogueIndex: 0,
      };
    }
    return { ...state, phaseElapsedMs: nextElapsed };
  }

  if (state.phase === 'turning-to-back') {
    const nextElapsed = state.phaseElapsedMs + dtMs;
    if (nextElapsed >= TURN_DURATION_MS) {
      return {
        phase: 'idle-back',
        phaseElapsedMs: 0,
        dialogueIndex: 0,
      };
    }
    return { ...state, phaseElapsedMs: nextElapsed };
  }

  return {
    ...state,
    phaseElapsedMs: state.phaseElapsedMs + dtMs,
  };
}
