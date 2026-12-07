import {z} from "zod"
const register=z.object({
  firstName:z.string().min(2).max(45),
  lastName:z.string().min(2).max(45).nullable(),
  email:z.email().max(322),
  password:z.string()

})
const loginvalid=z.object({

  email:z.email().max(322),
  password:z.string()

})
export {
  register,loginvalid
}