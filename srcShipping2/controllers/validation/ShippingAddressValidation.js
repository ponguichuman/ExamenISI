import { check } from 'express-validator'

const create = [
  check('alias')
    .exists()
    .isString()
    .isLength({ min: 1, max: 255 })
    .trim(),

  check('street')
    .exists()
    .isString()
    .isLength({ min: 1 })
    .trim(),

  check('city')
    .exists()
    .isString()
    .isLength({ min: 1 })
    .trim(),

  check('zipCode')
    .exists()
    .isString()
    .isLength({ min: 1, max: 20 })
    .trim(),

  check('province')
    .exists()
    .isString()
    .isLength({ min: 1, max: 255 })
    .trim(),

  check('isDefault')
    .not().exists()
]

const update = [
  check('alias')
    .exists()
    .isString()
    .isLength({ min: 1, max: 255 })
    .trim(),

  check('street')
    .exists()
    .isString()
    .isLength({ min: 1 })
    .trim(),

  check('city')
    .exists()
    .isString()
    .isLength({ min: 1 })
    .trim(),

  check('zipCode')
    .exists()
    .isString()
    .isLength({ min: 1, max: 20 })
    .trim(),

  check('province')
    .exists()
    .isString()
    .isLength({ min: 1, max: 255 })
    .trim(),

  check('userId')
    .not().exists(),

  check('isDefault')
    .not().exists()
]

export { create, update }
