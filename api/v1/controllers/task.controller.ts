import Task from "../models/task.model";
import { Request, Response } from "express";
import paginationHelper from "../helper/pagination";
import searchHelper from "../helper/search";

export const index = async (req: Request, res: Response) => {

  //Find
  interface find {
    deleted: Boolean,
    status?: string
    title?: RegExp
  }
  let find: find = {
    deleted: false
  }
  if (req.query.status) {
    find.status = req.query.status.toString();
  }
  //End Find

  //Sort
  const sort = {};
  if (req.query.sortKey && req.query.sortKey) {
    const sortKey = req.query.sortKey.toLocaleString();
    sort[sortKey] = req.query.sortValue;
  }
  //End Sort

  //pagination
  let initPagination = {
    currentPage: 1,
    limitItems: 3
  }
  const countTasks = await Task.countDocuments(find);
  const objectPagination = paginationHelper(
    initPagination,
    req.query,
    countTasks
  )
  //end pagination

  //search
  const objectSearch = searchHelper(req.query)

  if (objectSearch.keyword) {
    find.title = objectSearch.regex
  }
  //end search

  const tasks = await Task.find(find)
    .sort(sort)
    .limit(objectPagination.limitItems)
    .skip(objectPagination.skip);

  res.json(tasks)
}

export const detail = async (req: Request, res: Response) => {
  const id: string = req.params.id;
  const tasks = await Task.find({ _id: id, deleted: false });

  res.json(tasks)
}

export const changeStatus = async (req: Request, res: Response) => {
  try {

    const id: string = req.params.id;
    const status: string = req.body.status;

    await Task.updateOne({
      _id: id
    }, {
      status: status
    })

    res.json({
      code: 200,
      message: "Cap nhap trang thai thanh cong"
    });
  } catch (error) {
    res.json({
      code: 400,
      message: "Khong ton tai"
    });
  }
}


export const changeMulti = async (req: Request, res: Response) => {
  try {

    const ids: string[] = req.body.ids;
    const key: string = req.body.key;
    const value: string = req.body.value;

    switch (key) {

      case 'status':
        await Task.updateMany({
          _id: { $in: ids }
        }, {
          status: value
        })
        res.json({
          code: 200,
          message: "Cap nhap trang thai thanh cong"
        });
        break;

      default:
        res.json({
          code: 400,
          message: "Khong ton tai"
        });
        break;
    }

  } catch (error) {
    res.json({
      code: 400,
      message: "Khong ton tai"
    });
  }

}
export const create = async (req: Request, res: Response) => {
  try {

    const task = new Task(req.body);
    const data = await task.save();
    res.json({
      code: 200,
      message: "Tao thanh cong",
      data: data
    });
  } catch (error) {
    res.json({
      code: 400,
      message: "Loi"
    });
  }
}

export const edit = async (req: Request, res: Response) => {
  try {

    const id: string = req.params.id;
    await Task.updateOne({ _id: id }, req.body);

    res.json({
      code: 200,
      message: "Sua thanh cong",
    });
  } catch (error) {
    res.json({
      code: 400,
      message: "Loi"
    });
  }
}

export const deleteTask = async (req: Request, res: Response) => {
  try {

    const id: string = req.params.id;
    await Task.updateOne({ _id: id }, {
      deleted: true,
      deletedAt: new Date()
    });

    res.json({
      code: 200,
      message: "Xoa thanh cong",
    });
  } catch (error) {
    res.json({
      code: 400,
      message: "Loi"
    });
  }
}
export const deleteMulti = async (req: Request, res: Response) => {
  try {

    const ids: string[] = req.body.ids;
    const key: string = req.body.key;


    switch (key) {

      case 'delete':
        await Task.updateMany({
          _id: { $in: ids }
        }, {
          deleted: true,
          deletedAt: Date.now()
        })
        res.json({
          code: 200,
          message: "Xoa thanh cong"
        });
        break;

      default:
        res.json({
          code: 400,
          message: "Khong ton tai"
        });
        break;
    }

  } catch (error) {
    res.json({
      code: 400,
      message: "Khong ton tai"
    });
  }
} 