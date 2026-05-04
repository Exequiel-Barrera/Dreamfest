import express from 'express'

import { validateDay } from './helpers.ts'

import * as db from '../db/index.ts'

const router = express.Router()
export default router

router.post('/', async (req, res, next) => {
  try {
    const { name, description, time, day, locationId } = req.body
    const validatedDay = validateDay(day)

    // prepare event object
    const newEvent = {
      name,
      description,
      time,
      day: validatedDay,
      location_id: Number(locationId),
    }

    // insert into DB
    const [id] = await db.addNewEvent(newEvent)

    const url = `/api/v1/events/${id}`
    res.setHeader('Location', url)
    res.status(201).json({ location: url })
  } catch (e) {
    next(e)
  }
})

router.delete('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id)

    const deleted = await db.deleteEvent(id)

    if (deleted === 0) return res.sendStatus(404) // no event found

    res.sendStatus(204)
  } catch (e) {
    next(e)
  }
})

router.get('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    const event = await db.getEventById(id)

    if (!event) return res.sendStatus(404)

    res.json(event)
  } catch (e) {
    next(e)
  }
})

router.patch('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id)
    const { name, description, time, day, locationId } = req.body
    const validatedDay = validateDay(day)

    const updatedEvent = {
      id,
      name,
      description,
      time,
      day: validatedDay,
      location_id: Number(locationId),
    }

    const updatedRows = await db.updateEvent(updatedEvent)

    if (updatedRows === 0) return res.sendStatus(404)

    res.sendStatus(204)
  } catch (e) {
    next(e)
  }
})