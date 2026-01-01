import { GearRef } from "./gearRef";

export type BackpackItem = {
  ref: GearRef;

  acquiredAt: Date;

  //* Identity fields
  identity?: {
    nickname?: string;
    notes?: string;
    isFavorite?: boolean;
  };

  //* Usage fields
  usage?: {
    totalUseCount: number;        // 使用次数
    totalUseDurationSec: number;  // 累计使用时间（秒）
    lastUsedAt?: Date;

    // 可扩展
    avgSessionDurationSec?: number;
  };

  //* Lifecycle fields
  lifecycle?: {
    firstUsedAt?: Date;
    lastMaintenanceAt?: Date;
  };
};
