import { } from 'express-validator'

const create = [
  // TODO
  check('alias').exists().isString({ min: 1, max: 255 }), 
  check('street').exists().isString({min: 1, max: 255 }), 
  check('city').exists().isString({ min:1, max: 255 }), 
  check()
]

const update = [
  // TODO
]

export { create, update }
