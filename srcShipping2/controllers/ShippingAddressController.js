import { ShippingAddress } from '../models/models.js'
import { } from 'sequelize'

const ShippingAddressController = {
  async index (req, res) {
    try {
      const shippingAddresses = await ShippingAddress.findAll({
        where: {
          userId: req.user.id
        },
        order: [
          ['isDefault', 'DESC'],
          ['id', 'ASC']
        ]
      })
      res.json(shippingAddresses)
    } catch (err) {
      res.status(500).send(err)
    }
  },

  async create (req, res) {

  },

  async update (req, res) {
    try {
      await ShippingAddress.update(req.body, {
        where: {
          id: req.params.shippingAddressId
        }
      })

      const updatedShippingAddress = await ShippingAddress.findByPk(req.params.shippingAddressId)
      res.json(updatedShippingAddress)
    } catch (err) {
      res.status(500).send(err)
    }
  },

  async destroy (req, res) {
    try {
      const shippingAddress = await ShippingAddress.findByPk(req.params.shippingAddressId)

      // Quitar default a todas las del usuario
      await ShippingAddress.update(
        { isDefault: false },
        {
          where: { userId: req.user.id }
        }
      )

      // Poner esta como default
      shippingAddress.isDefault = true
      await shippingAddress.save()

      res.json(shippingAddress)
    } catch (err) {
      res.status(500).send(err)
    }
  },

  async markDefault (req, res) {
    try {
      const shippingAddress = await ShippingAddress.findByPk(req.params.shippingAddressId)

      // Quitar default a todas las del usuario
      await shippingAddress.update(
        { isDefault: false },
        {
          where: { userId: req.user.id }
        }
      )

      // Poner esta como default
      shippingAddress.isDefault = true
      await shippingAddress.save()

      res.json(shippingAddress)
    } catch (err) {
      res.status(500).send(err)
    }
  }
}

export default ShippingAddressController
