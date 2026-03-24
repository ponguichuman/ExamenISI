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
    const transaction = await sequelizeSession.transaction()
    try {
      const previousAddresses = await ShippingAddress.count({
        where: { userId: req.user.id },
        transaction
      })

      const newShippingAddress = ShippingAddress.build(req.body)
      newShippingAddress.userId = req.user.id

      if (previousAddresses === 0) {
        newShippingAddress.isDefault = true
      }

      const savedShippingAddress = await newShippingAddress.save({ transaction })
      await transaction.commit()
      res.json(savedShippingAddress)
    } catch (err) {
      await transaction.rollback()
      res.status(500).send(err)
    }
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

      const wasDefault = shippingAddress.isDefault
      const deletedUserId = shippingAddress.userId

      const result = await ShippingAddress.destroy({
        where: {
          id: req.params.shippingAddressId
        }
      })

      if (result !== 1) {
        return res.json('Could not delete shipping address.')
      }

      if (wasDefault) {
        const nextDefaultAddress = await ShippingAddress.findOne({
          where: {
            userId: deletedUserId
          },
          order: [['id', 'ASC']]
        })

        if (nextDefaultAddress) {
          nextDefaultAddress.isDefault = true
          await nextDefaultAddress.save()
        }
      }

      res.json('Succesfuly deleted shipping address id. ' + req.params.shippingAddressId)
    } catch (err) {
      res.status(500).send(err)
    }
  },

  async markDefault (req, res) {
    const transaction = await sequelizeSession.transaction()
    try {
      const shippingAddress = await ShippingAddress.findByPk(req.params.shippingAddressId, { transaction })

      await ShippingAddress.update(
        { isDefault: false },
        {
          where: {
            userId: req.user.id
          },
          transaction
        }
      )

      shippingAddress.isDefault = true
      await shippingAddress.save({ transaction })

      await transaction.commit()
      res.json(shippingAddress)
    } catch (err) {
      await transaction.rollback()
      res.status(500).send(err)
    }
  }
}

export default ShippingAddressController