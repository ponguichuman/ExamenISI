import { Review, Order } from '../models/models.js'

const userHasPlacedOrderInRestaurant = async (req, res, next) => {
  try{
    const orderCount = await Order.count({
      where: {
        restaurantId: req.params.restaurantId, 
        userId: req.users.id
      }
    })
    if(orderCount === 0){
      return res.status(409).json({ error: 'You must have placed an order in this restaurant before reviewing it' })
    }
    return next
  }catch(err){
    res.status(500).json({error: err.message })
  }
}

const checkCustomerHasNotReviewed = async (req, res, next) => {
  try{
    const cont = await Review.findOne({
      where: {
        restaurantId: req.params.restaurantId, 
        customerId: req.user.id
      }
    })
    if(cont){
      return res.status(409).json({ error: 'You have already reviewed this restaurant.' })
    }  
    return next()
  }catch(err){
    res.status(500).json({ error: err.message })
  }
  res.status(500).send('To be implemented')
}

const checkReviewOwnership = async (req, res, next) => {
  const review = await Review.findByPk(req.params.reviewId)
  if (review.customerId !== req.user.id) {
    return res.status(403).json({ message: 'You do not have permission to modify this review.' })
  }
  next()
}

const checkReviewBelongsToRestaurant = async (req, res, next) => {
  const { restaurantId, reviewId } = req.params

  try {
    const review = await Review.findByPk(reviewId)

    // El comparador doble es intencionado por la diferencia de tipo de datos string vs integer
    // eslint-disable-next-line eqeqeq
    if (review.restaurantId != restaurantId) {
      return res.status(409).json({ error: 'Review does not belong to the specified restaurant.' })
    }

    next()
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

export { checkCustomerHasNotReviewed, userHasPlacedOrderInRestaurant, checkReviewOwnership, checkReviewBelongsToRestaurant }
