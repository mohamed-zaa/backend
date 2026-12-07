
const User = require('../models/users');

exports.getUsers = async (req, res) => {
    const users = await User.find();
    res.json(users);
};

exports.getUserInfo = async (req, res) => {
    const user = await User.findById(req.params.id);

    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
};

exports.createUser = async (req, res) => {
    // console.log('req.body:', req.body);

    const user = new User(req.body);
    const saved = await user.save();

    res.status(201).json(saved);
};


exports.updateUser = async  (req, res)=>{
  const {id} = req.params;

try{
const updatedUser = await User.findByIdAndUpdate(id, req.body, { new :true});
if(!updatedUser){
  return res.status(404).send("user not found")
}
res.json(updatedUser)
}catch(err){
res.status(500).send("server error")
}


}