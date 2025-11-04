import { query } from "../_generated/server";

export const get = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db.query("todos").collect();
  },
});

// import { mutation, query } from "../_generated/server";
// import { v } from "convex/values";

// // returns all todos ordered by `order` ascending
// export const getTodos = query({
//   handler: async (ctx) => {
//     return await ctx.db.query("todos").order("asc", "order").collect();
//   },
// });

// export const addTodo = mutation({
//   args: { text: v.string() },
//   handler: async (ctx, args) => {
//     // Use Date.now() for createdAt, and set initial order to createdAt
//     const createdAt = Date.now();
//     await ctx.db.insert("todos", {
//       text: args.text,
//       completed: false,
//       createdAt,
//       order: createdAt,
//     });
//   },
// });

// export const toggleTodo = mutation({
//   args: { id: v.id("todos"), completed: v.boolean() },
//   handler: async (ctx, args) => {
//     await ctx.db.patch(args.id, { completed: args.completed });
//   },
// });

// export const deleteTodo = mutation({
//   args: { id: v.id("todos") },
//   handler: async (ctx, args) => {
//     await ctx.db.delete(args.id);
//   },
// });

// export const clearCompleted = mutation({
//   handler: async (ctx) => {
//     const completed = await ctx.db
//       .query("todos")
//       .filter((q) => q.eq(q.field("completed"), true))
//       .collect();
//     for (const t of completed) {
//       await ctx.db.delete(t._id);
//     }
//   },
// });

// export const reorderTodos = mutation({
//   // accepts an array of IDs in the new order
//   args: { ids: v.array(v.id("todos")) },
//   handler: async (ctx, args) => {
//     // Patch each id with a numeric order equal to its index
//     // Use index as order (0..n-1)
//     for (let i = 0; i < args.ids.length; i++) {
//       await ctx.db.patch(args.ids[i], { order: i });
//     }
//   },
// });
