import { DarkTheme, DefaultTheme, ThemeProvider, useRouter } from 'expo-router';
import { useColorScheme, View , Dimensions} from 'react-native';

import { AnimatedSplashOverlay } from '@/components/animated-icon';
import { Stack } from "expo-router";
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Progress from "react-native-progress";
const { width, height } = Dimensions.get("screen");

export default function RootLayout() {
  const colorScheme = useColorScheme();

  const [initialRoute, setInitialRoute] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
   const router = useRouter();

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const token = await AsyncStorage.getItem("token");
        setInitialRoute(token ? "home" : "login");
      } catch(error) {
        console.log(error);
        setInitialRoute("login")
      } finally {
        setIsLoading(false)
      }
    }
    checkLoginStatus();
  }, []);

   useEffect(() => {
    if (!isLoading && initialRoute) {
      router.replace(initialRoute as any);
    }
  }, [isLoading, initialRoute]);


if(isLoading) {
  return (
     <View
    style={{
      position: "absolute",
      width: width,
      height: height,
      top: 0,
      left: 0,
      justifyContent: "center",
      alignItems: "center",
      zIndex: 999,
    }}
  >
    <Progress.CircleSnail
      color={"rgb(168, 175, 179)"}
      size={250}
      thickness={8}
    />
  </View>
  )
}


  return (
    <ThemeProvider value={colorScheme === 'light' ? DarkTheme : DefaultTheme}>
      <AnimatedSplashOverlay />

      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="login" />
        <Stack.Screen name="signup" />
      </Stack>

    </ThemeProvider>
  );
}
