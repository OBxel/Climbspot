const mongoose = require("mongoose");

if (!process.env.MONGODB_URI) {
  throw "Cannot read MONGODB_URI, the uri seems to be undefined, have you set the environment variables ?";
}

mongoose.set('strictQuery', false);

mongoose
  .connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
    .then((x) => {
        // app.listen(3000);
    console.log(
      "\x1b[1m\x1b[36m%s\x1b[0m",
      `Connection to ${x.connection.name} established on port ${process.env.PORT}.`
    );
  })
  .catch((error) => {
    console.log(`An error occurred try to connect to the DB ${error}`);
  });
