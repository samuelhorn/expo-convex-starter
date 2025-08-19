import { ThemedButton } from "@/components/ThemedButton";
import { ThemedView } from "@/components/ThemedView";
import { colors } from "@/constants/colors";
import { useOnboarding } from "@/hooks/useOnboarding";
import { router } from "expo-router";
import { Image, useColorScheme, View } from "react-native";
import Onboarding from "react-native-onboarding-swiper";

export default function OnboardingScreen() {
  const colorScheme = useColorScheme();
  const theme = colorScheme === "dark" ? colors.dark : colors.light;
  const { markOnboardingCompleted } = useOnboarding();

  return (
    <ThemedView style={{ flex: 1 }}>
      <Onboarding
        bottomBarHighlight={false}
        containerStyles={{
          justifyContent: "flex-start",
        }}
        imageContainerStyles={{
          alignItems: "center",
          justifyContent: "center",
          marginBottom: 24,
          marginTop: 24,
          paddingBottom: 0,
        }}
        titleStyles={{
          color: theme.text,
          fontSize: 32,
          fontWeight: "bold",
        }}
        subTitleStyles={{
          color: theme.text,
        }}
        SkipButtonComponent={() => (
          <ThemedButton
            title="Skip"
            style={{
              marginLeft: 24,
            }}
            intent="secondary"
            onPress={async () => {
              await markOnboardingCompleted();
              router.back();
            }}
          />
        )}
        NextButtonComponent={({ ...props }) => (
          <ThemedButton
            title="Next"
            icon="chevron-right"
            iconPosition="right"
            style={{
              marginRight: 24,
            }}
            {...props}
          />
        )}
        DoneButtonComponent={() => (
          <ThemedButton
            title="Done"
            style={{
              marginRight: 24,
            }}
            icon="check"
            iconPosition="right"
            onPress={async () => {
              await markOnboardingCompleted();
              router.back();
            }}
          />
        )}
        DotComponent={({ selected }: { selected: boolean }) => {
          const backgroundColor = selected ? colors.primary : theme.button;

          return (
            <View
              style={{
                width: 16,
                height: 16,
                backgroundColor,
                borderRadius: 16,
                marginHorizontal: 4,
              }}
            />
          );
        }}
        pages={[
          {
            backgroundColor: theme.background,
            title: "First step",
            subtitle: "Done with React Native Onboarding Swiper",
            image: (
              <Image
                source={require("@/assets/images/onboarding-1.png")}
                style={{
                  width: 340,
                  height: 340,
                }}
              />
            ),
          },
          {
            backgroundColor: theme.background,
            title: "Second step",
            subtitle: "Done with React Native Onboarding Swiper",
            image: (
              <Image
                source={require("@/assets/images/onboarding-2.png")}
                style={{
                  width: 340,
                  height: 340,
                }}
              />
            ),
          },
          {
            backgroundColor: theme.background,
            title: "Third step",
            subtitle: "Done with React Native Onboarding Swiper",
            image: (
              <Image
                source={require("@/assets/images/onboarding-3.png")}
                style={{
                  width: 340,
                  height: 340,
                }}
              />
            ),
          },
        ]}
      />
    </ThemedView>
  );
}
