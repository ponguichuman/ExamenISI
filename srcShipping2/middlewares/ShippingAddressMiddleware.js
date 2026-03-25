import { ShippingAddress } from '../models/models.js'

export const checkShippingAddressOwnership = async (req, res, next) => {
  // TODO
  try {
    const shippingAddress = await ShippingAddress.findByPk(req.body.ShippingAddressId)
    if (req.user.id === shippingAddress.userId) {
      return next()
    } else {
      return res.status(403).send('')
    }
  } catch (err) {
    return res.status(500).send(err)
  }
}
