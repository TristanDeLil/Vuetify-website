import type { SensorValues } from './sensor'

export interface AllSensors {
    device_id: string,
    id: string,
    last_value: SensorValues,
    name: string,
    sensor_url: string,
    type: string,
    unit: string
}