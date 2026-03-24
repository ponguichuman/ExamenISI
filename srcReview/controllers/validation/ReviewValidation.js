import { check } from 'express-validator'

const create = [
  check('stars')
    .exists({ checkFalsy: true }).withMessage('Stars is required.')
    .isInt({ min: 0, max: 5 }).withMessage('Stars must be an integer between 0 and 5.')
]

const update = [
  check('stars')
    .exists({ checkFalsy: true }).withMessage('Stars is required.')
    .isInt({ min: 0, max: 5 }).withMessage('Stars must be an integer between 0 and 5.')
]

export { create, update }