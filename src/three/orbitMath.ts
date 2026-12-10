/**
 * 正面四周有界球坐标 3D 镜头数学内核（纯函数，支持 100% 单元测试）
 * - 支持在书桌正面四周（左右 ±55°、俯仰 41°..80°、远近 4.3..8.4）自由拖拽旋转与滚轮缩放
 * - 绝不穿入地板底部或绕到半开放背板背面，确保任意视角都像精致立体微缩景箱
 */

export interface OrbitAngles {
  /** 水平方位角（弧度，0 为正对书桌正面，正值向右前旋转，负值向左前旋转） */
  azimuth: number;
  /** 垂直极角（弧度，自 +Y 轴向下量度，越小越俯视，越大越平视） */
  polar: number;
  /** 相机距焦点距离 */
  distance: number;
}

export interface OrbitControllerState {
  current: OrbitAngles;
  target: OrbitAngles;
}

export const ORBIT_LIMITS = {
  azimuthMin: -0.72, // 约 -41°（保持在 L 型等轴角落书房正面敞开象限内，不穿左墙背面）
  azimuthMax: 0.72,  // 约 +41°（保持在 L 型等轴角落书房正面敞开象限内，不穿右墙背面）
  polarMin: 0.66,    // 约 37.8°（高俯视全览）
  polarMax: 1.34,    // 约 76.8°（正面微平视，不穿地板剖面）
  distanceMin: 4.2,
  distanceMax: 12.2,
} as const;

export const DEFAULT_ORBIT_ANGLES: OrbitAngles = {
  azimuth: 0,
  polar: 0.98,
  distance: 8.65,
};

export const SCENE_LOOK_AT = {
  x: 0,
  y: 0.68,
  z: -0.02,
} as const;

export const DRAG_CLICK_THRESHOLD_PX = 6;

export function clampVal(v: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, v));
}

export function clampOrbitAngles(angles: OrbitAngles): OrbitAngles {
  return {
    azimuth: clampVal(angles.azimuth, ORBIT_LIMITS.azimuthMin, ORBIT_LIMITS.azimuthMax),
    polar: clampVal(angles.polar, ORBIT_LIMITS.polarMin, ORBIT_LIMITS.polarMax),
    distance: clampVal(angles.distance, ORBIT_LIMITS.distanceMin, ORBIT_LIMITS.distanceMax),
  };
}

export function createInitialOrbitState(): OrbitControllerState {
  return {
    current: { ...DEFAULT_ORBIT_ANGLES },
    target: { ...DEFAULT_ORBIT_ANGLES },
  };
}

export function applyOrbitDragDelta(
  target: OrbitAngles,
  deltaPxX: number,
  deltaPxY: number,
  sensitivity = 0.0052
): OrbitAngles {
  return clampOrbitAngles({
    azimuth: target.azimuth - deltaPxX * sensitivity,
    polar: target.polar - deltaPxY * sensitivity * 0.82,
    distance: target.distance,
  });
}

export function applyOrbitZoomDelta(target: OrbitAngles, wheelDeltaY: number): OrbitAngles {
  const step = clampVal(wheelDeltaY, -180, 180) * 0.0032;
  return clampOrbitAngles({
    ...target,
    distance: target.distance + step,
  });
}

export function stepOrbitState(
  state: OrbitControllerState,
  dtSec: number,
  damping = 10.5
): OrbitControllerState {
  const alpha = 1 - Math.exp(-Math.max(0.001, dtSec) * damping);
  return {
    target: clampOrbitAngles(state.target),
    current: {
      azimuth: state.current.azimuth + (state.target.azimuth - state.current.azimuth) * alpha,
      polar: state.current.polar + (state.target.polar - state.current.polar) * alpha,
      distance: state.current.distance + (state.target.distance - state.current.distance) * alpha,
    },
  };
}

export function orbitToCartesian(
  angles: OrbitAngles,
  pointerNdcX = 0,
  pointerNdcY = 0
): { x: number; y: number; z: number } {
  const az = clampVal(
    angles.azimuth + pointerNdcX * 0.032,
    ORBIT_LIMITS.azimuthMin - 0.04,
    ORBIT_LIMITS.azimuthMax + 0.04
  );
  const po = clampVal(
    angles.polar - pointerNdcY * 0.024,
    ORBIT_LIMITS.polarMin - 0.03,
    ORBIT_LIMITS.polarMax + 0.03
  );
  const r = angles.distance;
  const sinP = Math.sin(po);

  return {
    x: SCENE_LOOK_AT.x + r * sinP * Math.sin(az),
    y: SCENE_LOOK_AT.y + r * Math.cos(po),
    z: SCENE_LOOK_AT.z + r * sinP * Math.cos(az),
  };
}

export function isOrbitRotatedAway(angles: OrbitAngles): boolean {
  return (
    Math.abs(angles.azimuth - DEFAULT_ORBIT_ANGLES.azimuth) > 0.08 ||
    Math.abs(angles.polar - DEFAULT_ORBIT_ANGLES.polar) > 0.08 ||
    Math.abs(angles.distance - DEFAULT_ORBIT_ANGLES.distance) > 0.35
  );
}
