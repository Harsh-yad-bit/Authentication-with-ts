import type {Request,Response,NextFunction} from "express"
import { db } from "../../db/index.js"
import { userTable } from "../../db/schema.js"
import { eq } from "drizzle-orm"
import { VerifyAccessToken } from "../utils/jwt.utils.js"
import ApiError from "../utils/ApiError.js"
import ApiResponse from "../utils/Apiresponse.js"
async function auth(req:Request,res:Response,next:NextFunction){
try{
  const accestoken=req.cookies.accessToken
if(!accestoken){ return next()}
const decoded=VerifyAccessToken(accestoken)
if(!decoded){
throw ApiError.badrequest("invalid token")
}
if(!decoded.id){
  throw ApiError.badrequest("invalid token")
}
const [user]=await db.select().from(userTable).where(eq(userTable.id,decoded.id))
if(!user){
    throw ApiError.badrequest("invalid token")
}
//@ts-ignore
req.user=user
return next()
}
catch(err){
  return next(err)
}

}
async function restrictAuth(req:Request,res:Response,next:NextFunction){
  //@ts-ignore
  if(!req.user){
    return next(ApiError.badrequest("User is not logged in"))
  }
 return  next()

}
export {
  auth,restrictAuth
}