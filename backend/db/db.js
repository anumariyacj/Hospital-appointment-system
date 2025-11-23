const mongoose = require('mongoose');

mongoose
  .connect(
    'mongodb+srv://anumariyacj:WBwEY7bNNqiX6BI3@techmindz.wj0872a.mongodb.net/?retryWrites=true&w=majority&appName=techmindz'
  )
  .then(() => {
    console.log('DB connected');
  })
  .catch(e => console.log(e));

module.exports = mongoose;
