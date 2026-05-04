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
  const location = await connection<Location>('locations')
    .where('id', id)
    .first()

  return location
}

export async function updateLocation(location: LocationData & { id: number }) {
  return connection('locations')
    .where('id', location.id)
    .update({
      name: location.name,
      description: location.description,
    })
}

export async function getEventsByDay(day: string) {
  const events = await connection('events')
    .join('locations', 'events.location_id', 'locations.id')
    .where('events.day', day)
    .select(
      'events.id',
      'events.day',
      'events.time',
      'events.name as eventName',
      'events.description',
      'locations.name as locationName'
    )

  return events as EventWithLocation[]
}

export async function addNewEvent(event: EventData) {
  return connection('events').insert(event)
}

export async function deleteEvent(id: number) {
  return connection('events')
    .where('id', id)
    .del()
}

export async function getEventById(id: number) {
  const event = await connection('events')
    .where('id', id)
    .select(
      'id',
      'day',
      'time',
      'name',
      'description',
      'location_id as locationId'
    )
    .first()

  return event as Event | undefined
}

export async function updateEvent(event: Event) {
  return connection('events')
    .where('id', event.id)
    .update({
      name: event.name,
      description: event.description,
      time: event.time,
      day: event.day,
      location_id: event.locationId,
    })
}