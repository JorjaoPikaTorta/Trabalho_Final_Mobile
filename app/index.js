import { useState } from "react";
import { View, Text, Button } from "react-native";
import { Link } from "expo-router";

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 12 }}>
      <Text style={{ fontSize: 18 }}>Tela inicial</Text>
      <Text>(ignorar o somar, ele é necessário)</Text>
      <Text>Contagem: {count}</Text>
      <Button title="Somar +1" onPress={() => setCount((c) => c + 1)} />
      
      <Link href="/jogos" asChild>
        <Button title="Catálogo de jogos" />
      </Link>
    </View>
  );
}