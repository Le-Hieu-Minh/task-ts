import { Request, Response } from "express";
import md5 from "md5";
import User from "../models/user.model";


export const register = async (req: Request, res: Response) => {
  req.body.password = md5(req.body.password);

  const existEmail = await User.findOne({
    email: req.body.email,
    deleted: false
  })

  if (existEmail) {
    res.json({
      code: 400,
      message: "Email da tom tai"
    })
  }
  else {

    const user = new User(req.body);

    await user.save();

    const token = user.token;
    res.cookie('token', token);

    res.json({
      code: 200,
      message: "Dang ky thanh cong",
      token: token
    })
  }


}
export const login = async (req: Request, res: Response) => {
  const email: string = req.body.email;
  const password: string = req.body.password;

  const user = await User.findOne({
    email: email,
    deleted: false
  })

  if (!user) {
    res.json({
      code: 400,
      message: "User khong ton tai"
    });
    return;
  }
  if (md5(password) !== user.password) {
    res.json({
      code: 400,
      message: "Sai mat khau"
    });
  }
  const token = user.token;
  res.cookie('token', token);
  res.json({
    code: 200,
    message: "Dang nhap thanh cong",
    token: token
  });

}
export const detail = async (req: Request, res: Response) => {




  res.json({
    code: 200,
    message: "Dang nhap thanh cong",
    info: req["user"]
  });

}
