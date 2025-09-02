// Simple storage wrapper that prefers AsyncStorage if available, otherwise falls back to in-memory.
// This avoids adding a new dependency while enabling persistence in development.

type Key = string;

const memory = new Map<string, string>();

let asyncStorage: any | null = null;
try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    asyncStorage = require('@react-native-async-storage/async-storage');
} catch {
    asyncStorage = null;
}

export async function getItem(key: Key): Promise<string | null> {
    try {
        if (asyncStorage?.getItem) {
            const value = await asyncStorage.getItem(key);
            console.log('Storage: getItem', key, '=', value ? 'exists' : 'null');
            return value;
        }
        const value = memory.has(key) ? memory.get(key)! : null;
        console.log('Storage: getItem (memory)', key, '=', value ? 'exists' : 'null');
        return value;
    } catch (error) {
        console.error('Storage: getItem error for key', key, ':', error);
        return null;
    }
}

export async function setItem(key: Key, value: string): Promise<void> {
    try {
        console.log('Storage: setItem', key, '=', value ? 'setting value' : 'setting empty');
        if (asyncStorage?.setItem) {
            await asyncStorage.setItem(key, value);
            return;
        }
        memory.set(key, value);
    } catch (error) {
        console.error('Storage: setItem error for key', key, ':', error);
        // noop
    }
}

export async function removeItem(key: Key): Promise<void> {
    try {
        console.log('Storage: removeItem', key);
        if (asyncStorage?.removeItem) {
            await asyncStorage.removeItem(key);
            return;
        }
        memory.delete(key);
    } catch (error) {
        console.error('Storage: removeItem error for key', key, ':', error);
        // noop
    }
}


