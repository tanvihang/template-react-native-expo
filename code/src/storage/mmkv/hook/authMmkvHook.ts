import { useMMKVString } from "react-native-mmkv"
import { STORAGE_KEYS } from "../storageKeys"
import { storage } from "../mmkvInstance"

export const useAccessToken = () => {
    return useMMKVString(
        STORAGE_KEYS.AUTH.ACCESS_TOKEN,
        storage
    )
}
