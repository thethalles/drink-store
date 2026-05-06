import React, { useState, useEffect, useReducer } from "react";
import { View, Text, TextInput, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";

type Produto = {
  id: number;
  nome: string;
  preco: number;
  imagem: any;
};

const produtosData: Produto[] = [
  { id: 1, nome: "Cerveja Heineken", preco: 6.99, imagem: require("./assets/drinks/heineken.jpg")},
  { id: 2, nome: "Vodka Absolut", preco: 89.90, imagem: require("./assets/drinks/vodka_absolut.jpg")},
  { id: 3, nome: "Whisky Jack Daniel's", preco: 129.90, imagem: require("./assets/drinks/jack_daniels.jpg")},
  { id: 4, nome: "Gin Tanqueray", preco: 99.90, imagem: require("./assets/drinks/tanqueray_gin.jpg")}
]

function favoritosReducer(state: number[], action: any) {
  switch (action.type) {
    case "TOGGLE_FAVORITO":
      return state.includes(action.id)
        ? state.filter(favId => favId !== action.id)
        : [...state, action.id];
    default:
      return state;
  }
}

export default function App() {
  const [filtro, setFiltro] = useState("");
  const [produtosFiltrados, setProdutosFiltrados] = useState(produtosData);

  const [favoritos, dispatch] = useReducer(favoritosReducer, []);

  useEffect(() => {
    const resultado = produtosData.filter((p) =>
      p.nome.toLowerCase().includes(filtro.toLowerCase())
    );
    setProdutosFiltrados(resultado);
  }, [filtro]);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Catálogo de Bebidas 🍻</Text>

      <TextInput
        style={styles.input}
        placeholder="Filtrar por nome..."
        value={filtro}
        onChangeText={setFiltro}
      />

      <Text style={styles.subtitulo}>Produtos</Text>

      <FlatList
        data={produtosFiltrados}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => {
          const isFavorito = favoritos.includes(item.id);

          return (
            <View style={styles.card}>
              <Image source={item.imagem} style={styles.imagem} />

              <View style={styles.info}>
                <Text style={styles.nome}>{item.nome}</Text>
                <Text style={styles.preco}>R$ {item.preco.toFixed(2)}</Text>
              </View>

              <TouchableOpacity
                onPress={() => dispatch({ type: "TOGGLE_FAVORITO", id: item.id })}
              >
                <Text style={[styles.favBotao, isFavorito && styles.favAtivo]}>
                  {isFavorito ? "★" : "☆"}
                </Text>
              </TouchableOpacity>
            </View>
          );
        }}
      />

      <Text style={styles.subtitulo}>Favoritos ⭐</Text>

      <FlatList
        data={produtosData.filter((p) => favoritos.includes(p.id))}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Text style={styles.favoritoItem}>• {item.nome}</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fafafa",
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitulo: {
    fontSize: 20,
    fontWeight: "600",
    marginTop: 20,
    marginBottom: 10,
  },
  input: {
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    marginBottom: 10,
    borderRadius: 10,
    elevation: 2,
  },
  imagem: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  info: {
    flex: 1,
    marginLeft: 10,
  },
  nome: {
    fontSize: 16,
    fontWeight: "bold",
  },
  preco: {
    fontSize: 14,
    color: "#555",
  },
  favBotao: {
    fontSize: 28,
    color: "#999",
  },
  favAtivo: {
    color: "#f1c40f",
  },
  favoritoItem: {
    fontSize: 16,
    paddingVertical: 4,
  },
});
