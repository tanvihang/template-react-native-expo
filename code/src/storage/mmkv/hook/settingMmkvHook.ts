import { useMMKVString } from "react-native-mmkv"
import { storage } from "../mmkvInstance"
import { STORAGE_KEYS } from "../storageKeys"

export const useThemeSetting = () => {
    return useMMKVString(
        STORAGE_KEYS.SETTINGS.THEME,
        storage
    )
}