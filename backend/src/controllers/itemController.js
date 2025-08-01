const itemModel = require("../models/itemModel")

// add items
const postItem = async (req, res) => {
    try {
        const imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`

        const newItem = new itemModel({
            userId: req.body.userId,
            product_name: req.body.product_name,
            price: req.body.price,
            seller_name: req.body.seller_name,
            mobile: req.body.mobile,
            location: req.body.location,
            description: req.body.description,
            category: req.body.category,
            expires_at: req.body.expires_at,
            image: imageUrl,
        })
        await newItem.save()
        res.status(201).json({ message: 'Item added successfully', item: newItem })
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

// get all items
const getAllItemsController = async (req, res) => {
    try {
        const items = await itemModel.find()
        res.status(200).json(items)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

// get single item
const getItemController = async (req, res) => {

    const itemId = req.params.id

    try {
        const item = await itemModel.findById(itemId)
        res.status(200).json(item)
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
}

module.exports = { postItem, getAllItemsController, getItemController }