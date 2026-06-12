import dotenv from 'dotenv';

dotenv.config();

if(!process.env.MONGO_URI){
    throw new error("MONGO_URI not defined");
}
if(!process.env.JWT_SECRET){
    throw new error("JWT_SECRET is not in the env")
}
if(!process.env.GOOGLE_CLIENT_ID){
    throw new error("GOOGLE_CLIENT_ID not defined");
}
if(!process.env.GOOGLE_CLIENT_SECRET){
    throw new error("GOOGLE_CLIENT_SECRET not defined");
}
if(!process.env.GOOGLE_REFRESH_TOKEN){
    throw new error("GOOGLE_REFRESH_TOKEN not defined");
}
if(!process.env.GOOGLE_USER){
    throw new error("GOOGLE_USER not defined");
}
const config={
    MONGO_URI:process.env.MONGO_URI,
    JWT_SECRET:process.env.JWT_SECRET,
    GOOGLE_CLIENT_ID:process.env.GOOGLE_CLIENT_ID,
    GOOGLE_CLIENT_SECRET:process.env.GOOGLE_CLIENT_SECRET,
    GOOGLE_REFRESH_TOKEN:process.env.GOOGLE_REFRESH_TOKEN,
    GOOGLE_USER:process.env.GOOGLE_USER
}
export default config;

