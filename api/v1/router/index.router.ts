import { Express } from "express";
import { taskRouter } from "./task.router";
import { userRouter } from "./user.router";

const mainV1Router = (app: Express): void => {
  const version = '/api/v1';
  app.use(version + '/tasks', taskRouter);
  app.use(version + '/users', userRouter);
}

export default mainV1Router;