import ShippingAddressController from '../controllers/ShippingAddressController.js'
import { isLoggedIn } from '../middlewares/AuthMiddleware.js'
import * as ShippingAddressMiddleware from '../middlewares/ShippingAddressMiddleware.js'
import { checkEntityExists } from '../middlewares/EntityMiddleware.js'
import { ShippingAddress } from '../models/models.js'

const loadFileRoutes = function (app) {
  app.route('/shippingaddresses')
    .get(
      isLoggedIn,
      ShippingAddressController.index
    )
    .post(
      isLoggedIn,
      ShippingAddressController.create
    )

  app.route('/shippingaddresses/:shippingAddressId')
    .delete(
      isLoggedIn,
      checkEntityExists(ShippingAddress, 'shippingAddressId'),
      ShippingAddressMiddleware.checkShippingAddressOwnership,
      ShippingAddressController.destroy
    )

  app.route('/shippingaddresses/:shippingAddressId/default')
    .patch(
      isLoggedIn,
      checkEntityExists(ShippingAddress, 'shippingAddressId'),
      ShippingAddressMiddleware.checkShippingAddressOwnership,
      ShippingAddressController.markDefault
    )
}

export default loadFileRoutes
