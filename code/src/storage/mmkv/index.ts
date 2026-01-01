// Export all storage utilities
export { storage } from './mmkvInstance';
export { STORAGE_KEYS } from './storageKeys';
export { StorageService } from './storageService';

// Export domain-specific storage services
export { AuthMmkvStorage } from './service/authMmkvService';
export { SettingsMmkvStorage } from './service/settingMmkvService';

export * from './hook/authMmkvHook';
export * from './hook/settingMmkvHook';