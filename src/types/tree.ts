import type { Location } from './location'

export interface Tree {
    id: string
    name: string
    location: Location
    image_url: string
    tree_url: string
    //name?: is optioneel
}