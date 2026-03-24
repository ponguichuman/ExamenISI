import { } from '../models/models.js'

export const checkShippingAddressOwnership = async (req, res, next) => {
  try {
    const shippingAddress = await ShippingAddress.findByPk(req.params.shippingAddressId)

    if (!shippingAddress) {
      return res.status(404).send('Not found')
    }

    if (shippingAddress.userId === req.user.id) {
      return next()
    } else {
      return res.status(403).send('Not enough privileges. This entity does not belong to you')
    }
  } catch (err) {
    return res.status(500).send(err)
  }
}
