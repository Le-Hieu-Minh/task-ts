
import { NextFunction, Request, Response } from "express";
import User from "../models/user.model";


export const requireAuth = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  if (req.headers.authorization) {
    const token: string = req.headers.authorization.split(' ')[1];
    console.log(token);


    const user = await User.findOne({
      token: token,
      deleted: false
    }).select('-password')
    if (!user) {
      res.json({
        code: 400,
        message: "Token khong hop le"
      });
      return;
    }
    // req.user = user;
    req["user"] = user;

    next();

  } else {
    res.json({
      code: 400,
      message: "Vui long gui lai token"
    });
  }

}