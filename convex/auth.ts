import Facebook from "@auth/core/providers/facebook";
import GitHub from "@auth/core/providers/github";
import Google from "@auth/core/providers/google";
import { Password } from "@convex-dev/auth/providers/Password";
import { convexAuth } from "@convex-dev/auth/server";
import { ResendOTPEmailVerification } from "./email_verification/ResendOTPEmailVerification";
import { ResendOTPPasswordReset } from "./password_reset/ResendOTPPasswordReset";

function deriveDisplayNameFromEmail(email?: string | null): string | undefined {
  if (!email) return undefined;
  const [localPart] = email.split("@");
  return localPart || undefined;
}

export const { auth, signIn, signOut, store, isAuthenticated } = convexAuth({
  providers: [
    GitHub,
    Google,
    Facebook,
    Password({
      id: "password-with-reset",
      reset: ResendOTPPasswordReset,
      verify: ResendOTPEmailVerification,
    }),
  ],
  callbacks: {
    async createOrUpdateUser(ctx, args) {
      console.log("=== AUTH CALLBACK ===");
      console.log("Profile:", args.profile);
      console.log("ExistingUserId:", args.existingUserId);

      // Check if there's an existing identity with this profile
      let existingUserWithIdentity: any = null;
      let foundByProvider = false;

      // 1. First, look for existing user identity by checking auth accounts table
      // The profile.id contains the OAuth provider's user ID
      const authAccountsWithSameId = await ctx.db
        .query("authAccounts")
        .filter((q) =>
          q.eq(q.field("providerAccountId"), String(args.profile.id))
        )
        .collect();

      console.log(
        "Found auth accounts by provider ID:",
        authAccountsWithSameId.length
      );

      if (authAccountsWithSameId.length > 0) {
        const existingAccount = authAccountsWithSameId[0];
        existingUserWithIdentity = await ctx.db.get(existingAccount.userId);
        foundByProvider = true;
        console.log(
          "Found existing user via provider account:",
          existingUserWithIdentity?._id
        );
      }

      // 2. If not found by provider ID, look for existing user by email
      if (!existingUserWithIdentity && args.profile.email) {
        console.log("Looking for existing user by email:", args.profile.email);

        const existingUserByEmail = await ctx.db
          .query("users")
          .filter((q) => q.eq(q.field("email"), args.profile.email))
          .first();

        if (existingUserByEmail) {
          existingUserWithIdentity = existingUserByEmail;
          console.log(
            "Found existing user via email:",
            existingUserWithIdentity._id
          );
        }
      }

      // Now handle the merging logic
      if (
        existingUserWithIdentity &&
        args.existingUserId &&
        existingUserWithIdentity._id !== args.existingUserId
      ) {
        // We found a different user - need to merge
        console.log(
          "Merging users:",
          existingUserWithIdentity._id,
          "->",
          args.existingUserId
        );

        // Transfer files from old user to new user
        const filesToTransfer = await ctx.db
          .query("files")
          .filter((q) => q.eq(q.field("userId"), existingUserWithIdentity._id))
          .collect();

        for (const file of filesToTransfer) {
          await ctx.db.patch(file._id, { userId: args.existingUserId });
          console.log("Transferred file:", file._id);
        }

        // Check if old user had custom uploaded images
        const hasCustomImages = filesToTransfer.length > 0;

        // Update the new user with the right data, preserving custom name if set
        const updates: any = {
          name:
            existingUserWithIdentity.name ||
            args.profile.name ||
            deriveDisplayNameFromEmail(
              existingUserWithIdentity.email || args.profile.email
            ),
          email: existingUserWithIdentity.email || args.profile.email,
        };

        // Only use OAuth image if no custom image exists
        if (!hasCustomImages && args.profile.image) {
          updates.image = args.profile.image;
        } else if (hasCustomImages && existingUserWithIdentity.image) {
          updates.image = existingUserWithIdentity.image;
        }

        await ctx.db.patch(args.existingUserId, updates);

        // Update auth account to point to new user (if found by provider)
        if (foundByProvider && authAccountsWithSameId.length > 0) {
          const existingAccount = authAccountsWithSameId[0];
          await ctx.db.patch(existingAccount._id, {
            userId: args.existingUserId,
          });
        }

        // Transfer any other auth accounts from old user to new user
        const otherAuthAccounts = await ctx.db
          .query("authAccounts")
          .filter((q) => q.eq(q.field("userId"), existingUserWithIdentity._id))
          .collect();

        for (const account of otherAuthAccounts) {
          await ctx.db.patch(account._id, { userId: args.existingUserId });
          console.log("Transferred auth account:", account.provider);
        }

        // Delete the old user
        await ctx.db.delete(existingUserWithIdentity._id);

        console.log(
          "Merge completed, preserving custom images:",
          hasCustomImages
        );

        return args.existingUserId;
      }

      // If we found an existing user by email but no merge needed,
      // return that user instead of creating a new one
      if (
        existingUserWithIdentity &&
        !foundByProvider &&
        !args.existingUserId
      ) {
        console.log(
          "Using existing user found by email:",
          existingUserWithIdentity._id
        );

        // Check if user has custom uploaded images
        const hasCustomImages = await ctx.db
          .query("files")
          .filter((q) => q.eq(q.field("userId"), existingUserWithIdentity._id))
          .first();

        const updates: any = {
          name:
            existingUserWithIdentity.name ||
            args.profile.name ||
            deriveDisplayNameFromEmail(
              existingUserWithIdentity.email || args.profile.email
            ),
          email: existingUserWithIdentity.email || args.profile.email,
        };

        // Only update image if no custom uploaded image exists
        if (!hasCustomImages && args.profile.image) {
          updates.image = args.profile.image;
        }

        // Only update if there are changes
        if (Object.keys(updates).length > 0) {
          await ctx.db.patch(existingUserWithIdentity._id, updates);
        }

        return existingUserWithIdentity._id;
      }

      // No merge needed - proceed with normal user creation/update
      if (args.existingUserId) {
        // Update existing user
        const currentUser = await ctx.db.get(args.existingUserId);

        // Check if user has custom uploaded images
        const hasCustomImages = await ctx.db
          .query("files")
          .filter((q) => q.eq(q.field("userId"), args.existingUserId))
          .first();

        const updates: any = {
          name:
            currentUser?.name ||
            args.profile.name ||
            deriveDisplayNameFromEmail(
              currentUser?.email || args.profile.email
            ),
          email: currentUser?.email || args.profile.email,
        };

        // Only update image if no custom uploaded image exists
        if (!hasCustomImages && args.profile.image) {
          updates.image = args.profile.image;
        }

        await ctx.db.patch(args.existingUserId, updates);
        return args.existingUserId;
      } else {
        // Create new user
        return await ctx.db.insert("users", {
          name:
            args.profile.name ||
            deriveDisplayNameFromEmail(args.profile.email) ||
            undefined,
          email: args.profile.email,
          image: args.profile.image,
        });
      }
    },
  },
});
