const express = require('express')
const app = express()
app.use(express.json())
const PORT = 5000;
const userRoutes = require('./routes/users')
const postRoutes = require('./routes/posts')
const mongoose = require('mongoose')
const cors = require('cors');
require('dotenv').config();
const bookRoutes = require('./routes/books');





let users = [
  { id: 1, name: 'Ayaan' },
  { id: 2, name: 'Fatima' },
  { id: 3, name: 'Zubeyr' }
];

// Get route ka 

app.use('/users', userRoutes)
app.use('/posts', postRoutes)
app.use(cors());
app.use('/books', bookRoutes);

app.get('/', (req ,res) => {
    res.send('hello express')
})


app.get('/users', (req, res) => {
  res.json(users);
});


// app.get('/users/:id', (req, res) => {
//   const user = users.find(u => u.id == req.params.id);
//   if (!user) return res.status(404).send('User not found');
//   res.json(user);
// });



// app.get('/users/:id', (req, res) => {
//   const user = users.find(u => u.id == req.params.id);
//   if (!user) return res.status(404).send('User not found');
//   res.json(user);
// });

// // post
// app.post('/users', (req, res) => {
//   const newUser = {
//     id: users.length + 1,
//     name: req.body.name
//   };
//   users.push(newUser);
//   res.status(201).json(newUser);
// });


// // put


// app.put('/users/:id', (req, res) => {
//   const user = users.find(u => u.id == req.params.id);
//   if (!user) return res.status(404).send('User not found');
//   user.name = req.body.name;
//   res.json(user);
// });

// // delete
// app.delete('/users/:id', (req, res) => {
//   users = users.filter(u => u.id != req.params.id);
//   res.send('User deleted');
// });

mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log(" ✅ mongo db coonected"))
.catch((err)=> console.log("✖️ connection err:",err))

    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
})

