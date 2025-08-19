import { Avatar } from "@/components/Avatar";
import { ThemedButton } from "@/components/ThemedButton";
import { ThemedCard } from "@/components/ThemedCard";
import { ThemedText } from "@/components/ThemedText";
import { ThemedTextInput } from "@/components/ThemedTextInput";
import { ThemedView } from "@/components/ThemedView";
import { api } from "@/convex/_generated/api";
import { useOnboarding } from "@/hooks/useOnboarding";
import { useAuthActions } from "@convex-dev/auth/react";
import { useMutation, useQuery } from "convex/react";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, ScrollView, TouchableOpacity, View } from "react-native";

export default function ProfileScreen() {
  const viewer = useQuery(api.users.viewer);
  const updateProfile = useMutation(api.users.updateProfile);
  const generateUploadUrl = useMutation(api.users.generateUploadUrl);
  const saveAvatarFile = useMutation(api.users.saveAvatarFile);
  const { signOut } = useAuthActions();
  const { resetOnboarding, hasCompletedOnboarding } = useOnboarding();

  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  // Set initial values when viewer data loads
  useEffect(() => {
    if (viewer) {
      setName(viewer.name || "");
    }
  }, [viewer]);

  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert("Error", "Name cannot be empty");
      return;
    }

    setIsLoading(true);
    try {
      await updateProfile({
        name: name.trim(),
      });
      Alert.alert("Success", "Profile updated successfully!");
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "Failed to update profile"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const pickImage = async () => {
    try {
      console.log("Starting image picker...");

      // Check current permission status first
      const currentPermission =
        await ImagePicker.getMediaLibraryPermissionsAsync();
      console.log("Current permission status:", currentPermission);

      let permissionResult = currentPermission;

      // Only request if we don't have permission
      if (!currentPermission.granted) {
        console.log("Requesting permission...");
        permissionResult =
          await ImagePicker.requestMediaLibraryPermissionsAsync();
        console.log("Permission request result:", permissionResult);
      }

      if (!permissionResult.granted) {
        Alert.alert(
          "Permission Required",
          "Permission to access camera roll is required!"
        );
        return;
      }

      console.log("Launching image library...");

      // Add a small delay to ensure permissions are fully processed
      await new Promise((resolve) => setTimeout(resolve, 100));

      // Pick image with simpler options first
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      console.log("Image picker result:", result);

      if (!result.canceled && result.assets && result.assets[0]) {
        console.log("Image selected, starting upload...");
        await uploadImage(result.assets[0]);
      } else {
        console.log("Image picker was canceled or no image selected");
      }
    } catch (error) {
      console.error("Image picker error:", error);
      Alert.alert(
        "Error",
        `Failed to pick image: ${error instanceof Error ? error.message : "Unknown error"}`
      );
    }
  };

  const uploadImage = async (imageAsset: ImagePicker.ImagePickerAsset) => {
    setIsUploadingImage(true);
    try {
      // Generate upload URL
      const uploadUrl = await generateUploadUrl();

      // Upload file
      const response = await fetch(imageAsset.uri);
      const blob = await response.blob();

      const uploadResponse = await fetch(uploadUrl, {
        method: "POST",
        headers: {
          "Content-Type": imageAsset.mimeType || "image/jpeg",
        },
        body: blob,
      });

      if (!uploadResponse.ok) {
        throw new Error("Failed to upload image");
      }

      const { storageId } = await uploadResponse.json();

      // Save file metadata and update user profile
      await saveAvatarFile({
        storageId,
        name: imageAsset.fileName || "avatar.jpg",
        type: imageAsset.mimeType || "image/jpeg",
        size: imageAsset.fileSize || blob.size,
      });

      Alert.alert("Success", "Profile picture updated successfully!");
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "Failed to upload image"
      );
      console.error("Upload error:", error);
    } finally {
      setIsUploadingImage(false);
    }
  };

  const hasChanges = () => {
    const currentName = viewer?.name || "";
    return name.trim() !== currentName;
  };

  if (!viewer) {
    return (
      <ThemedView
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      >
        <ThemedText>Loading...</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={{ flex: 1 }}>
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          padding: 24,
          gap: 24,
        }}
      >
        <ThemedText
          style={{
            fontSize: 24,
            fontWeight: "bold",
          }}
        >
          Edit Profile
        </ThemedText>

        {/* Avatar Section */}
        <ThemedView style={{ gap: 16, width: "100%" }}>
          <View style={{ gap: 8 }}>
            <ThemedText style={{ fontSize: 16, fontWeight: "600" }}>
              Profile Picture
            </ThemedText>

            <ThemedCard>
              <TouchableOpacity
                onPress={pickImage}
                disabled={isUploadingImage}
                style={{
                  borderRadius: 100,
                  overflow: "hidden",
                  width: 200,
                  height: 200,
                  alignSelf: "center",
                }}
              >
                <Avatar
                  image={viewer?.image}
                  size={200}
                  name={viewer?.name ?? viewer?.email}
                />
                {/* Upload overlay */}
                <ThemedView
                  style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    backgroundColor: "rgba(0,0,0,0.3)",
                    paddingBottom: 16,
                    paddingTop: 8,
                    alignItems: "center",
                  }}
                >
                  <ThemedText style={{ fontSize: 12, color: "white" }}>
                    {isUploadingImage ? "Uploading..." : "Tap to change"}
                  </ThemedText>
                </ThemedView>
              </TouchableOpacity>
            </ThemedCard>
          </View>
        </ThemedView>

        <ThemedView style={{ gap: 16 }}>
          <ThemedView style={{ gap: 8 }}>
            <ThemedText style={{ fontSize: 16, fontWeight: "600" }}>
              Display Name *
            </ThemedText>
            <ThemedTextInput
              value={name}
              onChangeText={setName}
              placeholder="Enter your name"
              maxLength={32}
            />
            <ThemedText style={{ fontSize: 12, opacity: 0.7 }}>
              {name.length}/32 characters
            </ThemedText>
          </ThemedView>
        </ThemedView>

        <ThemedView style={{ gap: 12, marginTop: 16 }}>
          {hasChanges() && (
            <ThemedText
              style={{ fontSize: 12, textAlign: "center", opacity: 0.7 }}
            >
              You have unsaved changes
            </ThemedText>
          )}
          <ThemedButton
            title={isLoading ? "Saving..." : "Save Changes"}
            onPress={handleSave}
            icon="save"
            intent="primary"
            style={{
              opacity: !hasChanges() || isLoading || isUploadingImage ? 0.5 : 1,
            }}
            disabled={!hasChanges() || isLoading || isUploadingImage}
          />

          <ThemedButton
            onPress={() => {
              router.push("/onboarding");
            }}
            title="View Onboarding"
            icon="book"
            intent="secondary"
            style={{
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
            }}
          />

          <ThemedButton
            onPress={async () => {
              await signOut();
              router.replace("/");
            }}
            title="Sign out"
            icon="logout"
            style={{
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
            }}
          />
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}
