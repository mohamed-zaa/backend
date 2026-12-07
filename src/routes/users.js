const express = require('express');
const router = express.Router();
const {getUsers, getUserInfo, createUser, updateUser} = require('../controllers/users')

router.get('/', getUsers)
router.get('/:id', (req, res) => {
    const id = req.params.id;
    res.send(`User ID: ${id}`);
});
router.post('/create', createUser)
router.put('/update/:id',updateUser)
module.exports = router;