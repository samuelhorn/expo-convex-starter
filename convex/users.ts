import { getAuthUserId } from "@convex-dev/auth/server";
import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const viewer = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    return userId !== null ? ctx.db.get(userId) : null;
  },
});

export const updateName = mutation({
  args: {
    name: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Must be logged in to update profile");
    }

    // Validate name length
    if (args.name.trim().length === 0) {
      throw new Error("Name cannot be empty");
    }

    if (args.name.length > 100) {
      throw new Error("Name cannot be longer than 100 characters");
    }

    await ctx.db.patch(userId, {
      name: args.name.trim(),
    });

    return { success: true };
  },
});

export const updateProfile = mutation({
  args: {
    name: v.optional(v.string()),
    image: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Must be logged in to update profile");
    }

    const updates: any = {};

    // Validate and set name if provided
    if (args.name !== undefined) {
      if (args.name.trim().length === 0) {
        throw new Error("Name cannot be empty");
      }
      if (args.name.length > 100) {
        throw new Error("Name cannot be longer than 100 characters");
      }
      updates.name = args.name.trim();
    }

    // Validate and set image URL if provided
    if (args.image !== undefined) {
      if (args.image.length > 500) {
        throw new Error("Image URL cannot be longer than 500 characters");
      }
      updates.image = args.image;
    }

    // Only update if there are changes
    if (Object.keys(updates).length > 0) {
      await ctx.db.patch(userId, updates);
    }

    return { success: true };
  },
});

export const generateUploadUrl = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Must be logged in to upload files");
    }

    return await ctx.storage.generateUploadUrl();
  },
});

export const saveAvatarFile = mutation({
  args: {
    storageId: v.id("_storage"),
    name: v.string(),
    type: v.string(),
    size: v.number(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      throw new Error("Must be logged in to save files");
    }

    // Validate file type (only images)
    if (!args.type.startsWith("image/")) {
      throw new Error("Only image files are allowed");
    }

    // Validate file size (5MB limit)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (args.size > maxSize) {
      throw new Error("File size cannot exceed 5MB");
    }

    // Remove existing avatar file for this user
    const existingFiles = await ctx.db
      .query("files")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .collect();

    for (const file of existingFiles) {
      await ctx.storage.delete(file.storageId);
      await ctx.db.delete(file._id);
    }

    // Save new file record
    const fileId = await ctx.db.insert("files", {
      name: args.name,
      type: args.type,
      size: args.size,
      storageId: args.storageId,
      userId,
    });

    // Get the file URL and update user's image field
    const fileUrl = await ctx.storage.getUrl(args.storageId);
    if (fileUrl) {
      await ctx.db.patch(userId, {
        image: fileUrl,
      });
    }

    return { success: true, fileId, fileUrl };
  },
});

export const getAvatarUrl = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (userId === null) {
      return null;
    }

    const user = await ctx.db.get(userId);
    if (!user?.image) {
      return null;
    }

    // If it's a storage URL, return it directly
    // If it's an external URL (from OAuth), return it as well
    return user.image;
  },
});
