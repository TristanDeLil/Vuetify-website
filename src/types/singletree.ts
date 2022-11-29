import type { Location } from './location'
import type { SensorValues } from './sensor'
export interface SingleTree {
    id: string
    name: string
    description: string
    location: Location
    image_url: string
    //name?: is optioneel
    devices: 
        {
        id: string,
        name: string
        },
    sensors:
        {
            id: string,
            type: string,
            name: string,
            unit: string,
            device_id: string,
            sensor_url: string,
            last_value: SensorValues
        },
    
}