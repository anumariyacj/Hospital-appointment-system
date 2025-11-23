require('dotenv').config();
const mongoose = require('mongoose');

const uri = `mongodb+srv://${process.env.NEW_USER}:${process.env.NEW_PASSWORD}@techmindz.wj0872a.mongodb.net/?retryWrites=true&w=majority&appName=techmindz`;

mongoose
  .connect(uri)
  .then(() => console.log('DB connected'))
  .catch(e => console.log(e));

module.exports = mongoose;
