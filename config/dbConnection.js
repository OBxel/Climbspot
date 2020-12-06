const mongoose = require("mongoose");

mongodb_uri = "mongodb+srv://test:<password>@cluster0.orwz7.mongodb.net/test"

if (process.env.MONGODB_URI) {
  mongodb_uri = process.env.MONGODB_URI;
}

mongoose
  .connect(mongodb_uri, {
    useCreateIndex: true,
    useNewUrlParser: true,
    useUnifiedTopology: true,
    useFindAndModify: false,
  })
    .then((x) => {
        // app.listen(5000);
    console.log(
      "\x1b[1m\x1b[36m%s\x1b[0m",
      `Connection to ${x.connection.name} established.`
    );
  })
  .catch((error) => {
    console.log(`An error occured try to connect to the DB ${error}`);
  });
