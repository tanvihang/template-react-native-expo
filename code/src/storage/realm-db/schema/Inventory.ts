
import { Realm } from '@realm/react';

export class BackpackItemIdentitySchema extends Realm.Object<BackpackItemIdentitySchema> {
  static schema = {
    name: 'BackpackItemIdentity',
    embedded: true,
    properties: {
      nickname: 'string?',
      notes: 'string?',
      isFavorite: 'bool?',
    },
  };
}

export class BackpackItemUsageSchema extends Realm.Object<BackpackItemUsageSchema> {
  static schema = {
    name: 'BackpackItemUsage',
    embedded: true,
    properties: {
      totalUseCount: { type: 'int', default: 0 },
      totalUseDurationSec: { type: 'int', default: 0 },
      lastUsedAt: 'date?',
      avgSessionDurationSec: 'int?',
    },
  };
}

export class BackpackItemLifecycleSchema extends Realm.Object<BackpackItemLifecycleSchema> {
  static schema = {
    name: 'BackpackItemLifecycle',
    embedded: true,
    properties: {
      firstUsedAt: 'date?',
      lastMaintenanceAt: 'date?',
    },
  };
}

export class BackpackItemSchema extends Realm.Object<BackpackItemSchema> {
  static schema = {
    name: 'BackpackItem',
    embedded: true,
    properties: {
      // GearRef
      gearId: 'string',
      category: 'string',

      acquiredAt: 'date',

      identity: 'BackpackItemIdentity?',
      usage: 'BackpackItemUsage?',
      lifecycle: 'BackpackItemLifecycle?',
    },
  };
}

export class UserBackpackSchema extends Realm.Object<UserBackpackSchema> {
  static schema = {
    name: 'UserBackpack',
    primaryKey: 'userId',
    properties: {
      userId: 'string',
      items: 'BackpackItem[]',
      updatedAt: 'date',
    },
  };
}