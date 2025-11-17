import { Link } from "expo-router";
import { Button, View } from "react-native";

export default function Home() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Link href="/bai1" asChild>
        <Button title="Bài 1" />
      </Link>
      <Link href="/bai2" asChild>
        <Button title="Bài 2" />
      </Link>
      <Link href="/bai3" asChild>
        <Button title="Bài 3" />
      </Link>
      <Link href="/bai4" asChild>
        <Button title="Bài 4" />
      </Link>
    </View>
  );
}
