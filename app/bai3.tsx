import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface WeatherData {
  temperature: number;
  windspeed: number;
}

export default function Bai3() {
  const [city, setCity] = useState<string>("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const fetchWeather = async () => {
    if (city.trim() === "") {
      setError("Vui lòng nhập tên thành phố.");
      return;
    }

    setError("");
    setLoading(true);
    setWeather(null);

    try {
      // Lấy tọa độ thành phố
      const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${city}`;
      const geoRes = await fetch(geoURL);
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        setError("Không tìm thấy thành phố.");
        setLoading(false);
        return;
      }

      const { latitude, longitude } = geoData.results[0];

      // Lấy thời tiết
      const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
      const weatherRes = await fetch(weatherURL);
      const weatherData = await weatherRes.json();

      setWeather(weatherData.current_weather);
    } catch (e) {
      setError("Lỗi tải dữ liệu.");
    }

    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Nhập tên thành phố…"
        value={city}
        onChangeText={setCity}
      />
      <TouchableOpacity style={styles.button} onPress={fetchWeather}>
        <Text>Xem thời tiết</Text>
      </TouchableOpacity>

      {loading && <Text style={styles.loading}>Đang tải…</Text>}
      {error !== "" && <Text style={styles.error}>{error}</Text>}

      {weather && (
        <View style={styles.result}>
          <Text style={styles.text}>Nhiệt độ: {weather.temperature}°C</Text>
          <Text style={styles.text}>Tốc độ gió: {weather.windspeed} km/h</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    backgroundColor: "#bd3434",
    justifyContent: "center",
    alignItems: "center",
  },
  input: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 5,
    marginBottom: 10,
    width: "100%",
    backgroundColor: "#ffffff",
    color: "#000000",
  },
  loading: { marginTop: 10, fontSize: 16, color: "#ffffff" },
  error: { marginTop: 10, color: "#ffffff" },
  result: { marginTop: 20 },
  text: { fontSize: 18, color: "#ffffff", marginBottom: 10 },
  button: {
    backgroundColor: "#c39a33",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    width: "60%",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
