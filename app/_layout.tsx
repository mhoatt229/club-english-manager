import React, { useEffect, useState } from "react";
import { Stack, useRouter, useSegments } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../config/firebaseConfig";
import { View, ActivityIndicator } from "react-native";

export default function Layout() {
  const router = useRouter();
  const segments = useSegments();
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setInitializing(false);
    });
    return unsub;
  }, []);

  useEffect(() => {
    if (initializing) return;
    const current = segments[0];
    if (!user && current !== "login") router.replace("/login");
    if (user && current === "login") router.replace("/");
  }, [user, initializing, segments]);

  if (initializing)
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#0B7D3B" />
      </View>
    );

   return (
    <Stack screenOptions={{ headerTitleAlign: "center" }}>
    <Stack screenOptions={{ headerShown: false}}/>
    <Stack.Screen name="login" options={{ headerShown: false }} />
    <Stack.Screen name="index" options={{ headerShown: false }} />
    <Stack.Screen name="addUser" options={{ title: "Add Member", headerBackTitle: "Back" }} />
    <Stack.Screen name="editUser" options={{ title: "Edit Member", headerBackTitle: "Back" }} />
    </Stack>
  );
}
