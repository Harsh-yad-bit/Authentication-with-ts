import type {Request,Response} from "express"
import { register,loginvalid } from "./model.js"
import ApiError from "../../utils/ApiError.js"
import { userTable } from "../../../db/schema.js"
import { eq } from "drizzle-orm"
import { db } from "../../../db/index.js"
import crypto from "crypto"
import ApiResponse from "../../utils/Apiresponse.js"
import { generateAccessToken, generateRefreshToken, VerifyAccessToken, VerifyRefreshToken } from "../../utils/jwt.utils.js"


const signup=async(req:Request,res:Response)=>{
const validationResult= await register.safeParseAsync(req.body)
if(validationResult.error) throw ApiError.badrequest("please send required data")
  const {firstName,lastName,email,password}=req.body
const [user]=await db.select().from(userTable).where(eq(userTable.email,email))
 if(user){
   throw ApiError.badrequest("user already exist with this email")
 } 
 const salt =crypto.randomBytes(32).toString("hex")
 const hashedpassword = crypto.createHmac('sha256',salt).update(password).digest("hex")
await db.insert(userTable).values({
  firstName,
  lastName,
  email,
  password:hashedpassword,
  salt
})
ApiResponse.created(res,"user is created")

}
const loginhandle=async(req:Request,res:Response)=>{
  const validationResult= await loginvalid.safeParseAsync(req.body)
if(validationResult.error) throw ApiError.badrequest("please send required data")
  const {email,password}=req.body
const [user]=await db.select().from(userTable).where(eq(userTable.email,email))
if(!user){
  throw ApiError.notfound("user with this email not found")
}
const salt =user.salt

 const hashedpassword = crypto.createHmac('sha256',salt!).update(password).digest("hex")
const isMatch= user.password===hashedpassword
 if(!isMatch){
    throw ApiError.notfound("invalid email or password")
 }
 const accessToken=generateAccessToken({id:user.id})
  const refreshToken=generateRefreshToken({id:user.id})
  db.update(userTable).set({refreshToken}).where(eq(userTable.id,user.id))
res.cookie("accessToken",accessToken,{
  httpOnly:true,
  secure:true
})
res.cookie("refreshToken",refreshToken,{
  httpOnly:true,
  secure:true
})
ApiResponse.accepted(res,"user login successfully")
}
const getme=async(req:Request,res:Response)=>{
const accesstoken=req.cookies.accessToken
const decoded= await VerifyAccessToken(accesstoken)
if(!decoded){
  throw ApiError.badrequest("token are invalid ")
}

const [user]=await db.select().from(userTable).where(eq(userTable.id,decoded.id))
if (!user) {
  throw ApiError.notfound("User not found");
}
const userobj = {
  id: user.id,
  firstName: user.firstName,
  lastName: user.lastName,
  email: user.email
};

return res.status(200).json(userobj)

}
const refresh=async(req:Request,res:Response)=>{
  const refreshToken=req.cookies.refreshToken
  if(!refreshToken) {
     throw ApiError.badrequest("token are invalid ")}
  const decoded=VerifyRefreshToken(refreshToken)
  if(!decoded){
      throw ApiError.badrequest("token are invalid ")
  }
 if(!decoded.id){      throw ApiError.badrequest("token are invalid ")}
  const newaccessToken=generateAccessToken({id:decoded.id})
  const newrefreshToken=generateRefreshToken({id:decoded.id})
  await db.update(userTable).set({refreshToken : newrefreshToken}).where(eq(userTable.id,decoded.id))

res.clearCookie("accessToken")
res.clearCookie("refreshToken")
res.cookie("accessToken",newaccessToken,{
  httpOnly:true,
  secure:true
})
res.cookie("refreshToken",newrefreshToken,{
  httpOnly:true,
  secure:true
})
}
const logout=async(req:Request,res:Response)=>{
  //@ts-ignore
  const id=req.user.id
  if(!id){
       throw ApiError.badrequest()
  }

await db.update(userTable).set({refreshToken:null}).where(eq(userTable.id,id))
 
res.clearCookie("accessToken")
res.clearCookie("refreshToken")
return ApiResponse.ok(res,"user logout")
}
export {
signup,
  loginhandle,
  getme,
  logout,
  refresh
}
