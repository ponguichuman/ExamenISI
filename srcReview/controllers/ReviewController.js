import { Review, User } from '../models/models.js'

const indexRestaurant = async function (req, res) {
  try {
    const reviews = await Review.findAll({
      where: { restaurantId: req.params.restaurantId },
      include: [{
        model: User,
        as: 'customer',
        attributes: ['id', 'firstName', 'lastName', 'avatar']
      }]
    })
    res.json(reviews)
  } catch (err) {
    res.status(500).send(err)
  }
}

const create = async function (req, res) {
  try {
    const newReview = Review.build(req.body)
    newReview.restaurantId = req.params.restaurantId
    newReview.customerId = req.user.id
    const savedReview = await newReview.save()
    const review = await Review.findByPk(savedReview.id, {
      include: [{
        model: User,
        as: 'customer',
        attributes: ['id', 'firstName', 'lastName', 'avatar']
      }]
    })
    res.json(review)
  } catch (err) {
    res.status(500).send(err)
  }
}

const update = async function (req, res) {
  try {
    await Review.update(req.body, { where: { id: req.params.reviewId } })
    const updatedReview = await Review.findByPk(req.params.reviewId, {
      include: [{
        model: User,
        as: 'customer',
        attributes: ['id', 'firstName', 'lastName', 'avatar']
      }]
    })
    res.json(updatedReview)
  } catch (err) {
    res.status(500).send(err)
  }
}

const destroy = async function (req, res) {
  try {
    const deletedRows = await Review.destroy({ where: { id: req.params.reviewId } })
    res.json(deletedRows)
  } catch (err) {
    res.status(500).send(err)
  }
}

export default { indexRestaurant, create, update, destroy }