import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// Query to get all todos from the database
export const getTodos = query({
    handler: async (ctx) => {
        const todos = await ctx.db.query("todos").order("desc").collect();
        return todos;
    }
})

// Mutation to add a new todo to the database
export const addTodo = mutation({
    args: { text: v.string() },
    handler: async (ctx, args) => {
        const todoId = await ctx.db.insert("todos", {
            text: args.text,
            isCompleted: false,
        });
        return todoId;
    }
})

// Mutation to toggle the completion status of a todo
export const toggleTodo = mutation({
    args: { id: v.id("todos") },
    handler: async (ctx, args) => {
        const todo = await ctx.db.get(args.id);
        if (!todo) {
            throw new Error("Todo not found");
        }
        await ctx.db.patch(args.id, { isCompleted: !todo.isCompleted });
    }
})

// Mutation to delete a todo from the database
export const deleteTodo = mutation({
    args: { id: v.id("todos") },
    handler: async (ctx, args) => {
        await ctx.db.delete(args.id);
    }
})

// mutation to edit the text of a todo
export const updateTodo = mutation({
    args: { id: v.id("todos"), newText: v.string() },
    handler: async (ctx, args) => {
        await ctx.db.patch(args.id, { text: args.newText });
    }
})

// mutation to clear all todos
export const clearTodos = mutation({
    handler: async (ctx) => {
        const todos = await ctx.db.query("todos").collect();
        for (const todo of todos) {
            await ctx.db.delete(todo._id);
        }
        return {deletedCount: todos.length}
    }
})