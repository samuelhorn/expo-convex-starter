import { authTables } from "@convex-dev/auth/server";
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

const schema = defineSchema({
  ...authTables,
  // Add file storage tables for user avatars
  files: defineTable({
    name: v.string(),
    type: v.string(),
    size: v.number(),
    storageId: v.id("_storage"),
    userId: v.id("users"),
  }).index("by_user", ["userId"]),
  // Your other tables...
});

export default schema;
