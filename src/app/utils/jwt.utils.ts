import jwt from "jsonwebtoken"
import dotenv from "dotenv"
import env from "../../env.js"
dotenv.config()
interface datatypeOfPayload{
  id:string
}




function generateAccessToken(payload: datatypeOfPayload): string {
  return jwt.sign(
    payload,
    env.ACCESS_TOKEN_SCERET,
   {  expiresIn: env.ACCESS_TOKEN_EXPRIES_IN as NonNullable<jwt.SignOptions["expiresIn"]>}
  );
}
function generateRefreshToken(payload:datatypeOfPayload){

const token =jwt.sign(payload,env.REFRESH_TOKEN_SCERET,{
expiresIn: env.REFRESH_TOKEN_EXPRIES_IN as NonNullable<jwt.SignOptions["expiresIn"]>
})
 return token
}
function VerifyAccessToken(token:string){

   
  const payload=jwt.verify(token,env.ACCESS_TOKEN_SCERET) as datatypeOfPayload
  return payload
}
function VerifyRefreshToken(token:string){

  const payload =jwt.verify(token,env.REFRESH_TOKEN_SCERET) as datatypeOfPayload
  return payload
}
export {
  generateAccessToken,
  generateRefreshToken,
  VerifyAccessToken,
  VerifyRefreshToken
}