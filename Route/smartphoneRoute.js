const express = require("express");
const { smartphoneCreate, getPhone, getPhoneById } = require("../Controller/smartphoneControl");


const router = express.Router();


router.route('/createphone').post(smartphoneCreate)
router.route('/allphones').get(getPhone)
router.route('/:id').get(getPhoneById)


module.exports = router