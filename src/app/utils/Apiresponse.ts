import type { Response } from "express";

class ApiResponse{
  static ok (res:Response,message="ok",data="null"){
res.status(200).json({
  succes:true,
  message,
  data
})
  }
    static created (res:Response,message="created",data="null"){
res.status(201).json({
  succes:true,
  message,
  data
})
  }
    static accepted (res:Response,message="accept",data="null"){
res.status(203).json({
  succes:true,
  message,
  data
})
  }
    static nocontent (res:Response,message="no-content",data="null"){
res.status(204).json({
  succes:true,
  message,
  data
})
  }
}
export default ApiResponse