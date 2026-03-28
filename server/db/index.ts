import knexFile from './knexfile.js'
import knex from 'knex'
import type { Location, LocationData } from '../../models/Location.ts'
import type { Event, EventWithLocation, EventData } from '../../models/Event.ts'

type Environment = 'production' | 'test' | 'development'

const environment = (process.env.NODE_ENV || 'development') as Environment
const config = knexFile[environment]
export const connection = knex(config)

export async function getAllLocations() {
  const locations = await connection<Location>('locations').select()
  return locations
}
export async function getLocationById(id: number) {
  const location = await connection('locations').where({ 'id': id }).first()
  return location as Location
}

export async function updateLocation(updateLocation: LocationData) {

  return connection('locations')
    .where({ 'id': updateLocation.id })
    .update(updateLocation)
}