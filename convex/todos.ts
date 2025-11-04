// import { mutation, query } from "./_generated/server";
// import { v } from "convex/values";

// // 🧩 Get all todos
// export const getTodos = query({
//   handler: async (ctx) => {
//     return await ctx.db.query("todos").order("desc").collect();
//   },
// });

// // 🧩 Add a new todo
// export const addTodo = mutation({
//   args: { text: v.string() },
//   handler: async (ctx, args) => {
//     await ctx.db.insert("todos", {
//       text: args.text,
//       completed: false,
//       createdAt: Date.now(),
//     });
//   },
// });

// // 🧩 Toggle a todo
// export const toggleTodo = mutation({
//   args: { id: v.id("todos"), completed: v.boolean() },
//   handler: async (ctx, args) => {
//     await ctx.db.patch(args.id, { completed: args.completed });
//   },
// });

// // 🧩 Delete a todo
// export const deleteTodo = mutation({
//   args: { id: v.id("todos") },
//   handler: async (ctx, args) => {
//     await ctx.db.delete(args.id);
//   },
// });

// // 🧩 Clear completed
// export const clearCompleted = mutation({
//   handler: async (ctx) => {
//     const completed = await ctx.db
//       .query("todos")
//       .filter((q) => q.eq(q.field("completed"), true))
//       .collect();
//     for (const todo of completed) {
//       await ctx.db.delete(todo._id);
//     }
//   },
// });
