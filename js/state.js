export const state = { language: 'en', licenceService: null, location: null, rto: null, vehicleClasses: [], completedSteps: [], checklist: [], activeQuestion: null };
export function updateState(partial) { Object.assign(state, partial); }
export function toggleVehicle(code) { state.vehicleClasses = state.vehicleClasses.includes(code) ? state.vehicleClasses.filter((item) => item !== code) : [...state.vehicleClasses, code]; }
