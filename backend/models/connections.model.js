import mongoose from "mongoose";

const ConnectionSchema = new  mongoose.Schema({
    userId: {
        type : mongoose.Schema.Types.ObjectId,
        ref: "User"
      },
      connectionId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
      },
      status_accepted : {
        type : true,
        default : null
      },
});

const Connection = mongoose.model("Connection",ConnectionSchema);

export default Connection;