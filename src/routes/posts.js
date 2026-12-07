const express = require('express');
const {getPosts} = require('../controllers/posts')
const router = express.Router();

router.get('/', (req, res) => {
    res.send('Posts route is working');
});



module.exports = router;