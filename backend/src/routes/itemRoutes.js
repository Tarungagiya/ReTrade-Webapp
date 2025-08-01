const express = require('express');
const { postItem, getAllItemsController, getItemController } = require('../controllers/itemController');
const upload = require('../middleware/upload');

const router = express.Router()

router.post('/add', upload.single('image'), postItem)
router.get('/getAllItems', getAllItemsController)
router.get('/getItem/:id', getItemController)

module.exports = router