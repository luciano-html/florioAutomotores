import { DEFAULT_CONFIG, INITIAL_VEHICLES } from '../data/initialVehicles';
import { DealershipConfig, Vehicle } from '../types/vehicle';

const VEHICLES_KEY = 'florio_vehicles_v1';
const CONFIG_KEY = 'florio_config_v1';

export function loadVehicles(): Vehicle[] {
  if (typeof window === 'undefined') return INITIAL_VEHICLES;
  try {
    const raw = window.localStorage.getItem(VEHICLES_KEY);
    if (!raw) return INITIAL_VEHICLES;
    const parsed = JSON.parse(raw) as Vehicle[];
    if (!Array.isArray(parsed) || parsed.length === 0) {
      window.localStorage.removeItem(VEHICLES_KEY);
      return INITIAL_VEHICLES;
    }
    // Unidades guardadas antes de que existiera "condition" se toman como usadas.
    return parsed.map((v) => ({ ...v, condition: v.condition ?? 'usado' }));
  } catch {
    return INITIAL_VEHICLES;
  }
}

export function saveVehicles(vehicles: Vehicle[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(VEHICLES_KEY, JSON.stringify(vehicles));
  } catch (err) {
    console.error('Error al guardar el inventario en localStorage:', err);
  }
}

export function loadConfig(): DealershipConfig {
  if (typeof window === 'undefined') return DEFAULT_CONFIG;
  try {
    const raw = window.localStorage.getItem(CONFIG_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw) as Partial<DealershipConfig>;
    if (!parsed.whatsappNumber) {
      window.localStorage.removeItem(CONFIG_KEY);
      return DEFAULT_CONFIG;
    }
    // Los locales salen siempre del código: así una corrección de dirección o coordenada llega a todos.
    return { ...DEFAULT_CONFIG, ...parsed, branches: DEFAULT_CONFIG.branches, sellers: parsed.sellers?.length ? parsed.sellers : DEFAULT_CONFIG.sellers };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function saveConfig(config: DealershipConfig): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
  } catch (err) {
    console.error('Error al guardar la configuración:', err);
  }
}

export function resetDemoData(): { vehicles: Vehicle[]; config: DealershipConfig } {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(VEHICLES_KEY);
    window.localStorage.removeItem(CONFIG_KEY);
  }
  return { vehicles: INITIAL_VEHICLES, config: DEFAULT_CONFIG };
}
