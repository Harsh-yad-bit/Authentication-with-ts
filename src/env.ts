// env validation 
import {z} from "zod"
const envschema=z.object({
  ACCESS_TOKEN_SCERET:z.string(),
ACCESS_TOKEN_EXPRIES_IN:z.string(),
REFRESH_TOKEN_SCERET:z.string(),
REFRESH_TOKEN_EXPRIES_IN:z.string()
})
const envparse= (env:NodeJS.ProcessEnv)=>{
const validationresult= envschema.safeParse(env)
if(validationresult.error){ throw new Error("env file is not match with env.example")
  
}
return validationresult.data
}
const env=envparse(process.env)
export default env
