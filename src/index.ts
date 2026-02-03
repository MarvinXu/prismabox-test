import { Elysia } from "elysia";
import { TodoWhereUnique } from "./generated/prismabox/Todo";

const app = new Elysia()
  .get("/", () => "Hello Elysia")
  .get("todos/:id", ({ params }) => params.id, { params: TodoWhereUnique })
  .listen(3000);

console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);
