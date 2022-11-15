import type { Location } from "@/types/location";

export function distance_points(pointA : Location,pointB : Location){
    const latDiff = pointA.latitude - pointB.latitude;
    const longDiff = pointA.longitude - pointB.longitude;

    return Math.sqrt(latDiff*latDiff + longDiff*longDiff);
}