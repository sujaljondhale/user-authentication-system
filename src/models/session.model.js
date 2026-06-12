import mongoose from 'mongoose';

const sessionSchema=new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"users",
        required:[true,'user is required']
    },
    refreshtokenHash:{
        type: String,
        required:[true,"refresh token hash is reqd"]
    },
    ip:{
        type:String,
        required:[true,"ip is reqd"]
    },
    userAgent:{
        type:String,
        required:[true,"user agent is reqd"]
    },
    revoked:{
        type:Boolean,
        default:false

    }
},{
    timestamps:true
}
)

const sessionModel = mongoose.model("sessions", sessionSchema)
export default sessionModel