import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Trang chủ" }} />
      <Stack.Screen name="bai1" options={{ title: "Bài 1" }} />
      <Stack.Screen name="bai2" options={{ title: "Bài 2" }} />
      <Stack.Screen name="bai3" options={{ title: "Bài 3" }} />
      <Stack.Screen name="bai4" options={{ title: "Bài 4" }} />
    </Stack>
  );
}
