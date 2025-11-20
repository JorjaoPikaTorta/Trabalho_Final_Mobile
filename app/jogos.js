import { SafeAreaView } from "react-native-safe-area-context";
import { Button, StyleSheet, Text, TextInput, FlatList, View, TouchableOpacity, Alert } from "react-native";
import { useState, useEffect } from "react";

async function getJogos(){
    const resposta = await fetch(`http://177.44.248.50:8080/games`);
    if (resposta.ok) {
      const payload = await resposta.json();
      return payload;
    }
}

async function getJogoById(id){
    const resposta = await fetch(`http://177.44.248.50:8080/games/${id}`);
    if (resposta.ok) {
      const payload = await resposta.json();
      return payload;
    }
}


async function cadastra(title, slug, description, price ){
    const resposta = await fetch(`http://177.44.248.50:8080/games`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, slug, description, price }),
    });
    return resposta.ok;
}

async function edita(id, title, slug, description, price){
    const resposta = await fetch(`http://177.44.248.50:8080/games/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, slug, description, price }),
    });
    return resposta.ok;
}

async function apaga(id){
    const resposta = await fetch(`http://177.44.248.50:8080/games/${id}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    });
    return resposta.ok;
}

export default function Jogos() {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [jogos, setJogos] = useState([]);

  async function carregarJogos(){
    const lista = await getJogos();
    setJogos(lista);
  }

  function validarCampos() {
  if (!title.trim() || !slug.trim() || !description.trim() || !price.trim()) {
    Alert.alert("Campos obrigatórios", "Preencha todos os campos antes de salvar.");
    return false;
  }
  return true;
}

  async function salvar(){
    if (!validarCampos()) return;
    const ok = await cadastra(title, slug, description, Number(price));
    if (ok) {
      setTitle("");
      setSlug("");
      setDescription("");
      setPrice("");
      await carregarJogos();
    }
  }

  async function atualizar(){
    if (!validarCampos()) return;
    if (!editingId) return;
    const ok = await edita(editingId, title, slug, description, Number(price));
    if (ok) {
      setTitle("");
      setSlug("");
      setDescription("");
      setPrice("");
      setEditingId(null);
      await carregarJogos();
    }
  }

  async function editarTarefa(id){
    const jogo = await getJogoById(id);
    if (!jogo) return;
    setTitle(jogo.title);
    setSlug(jogo.slug);
    setDescription(jogo.description);
    setPrice(String(jogo.price));
    setEditingId(id);
  }

  async function excluir(id){
    const ok = await apaga(id);
    if (ok) await carregarJogos();
  }

  useEffect(() => {
    carregarJogos();
  }, []);

  return (
    <SafeAreaView style={estilos.container}>
      <TextInput
        placeholder="Nome"
        value={title}
        onChangeText={setTitle}
        style={estilos.input}
      />
       <TextInput
        placeholder="Slug"
        value={slug}
        onChangeText={setSlug}
        style={estilos.input}
      />
      <TextInput
        placeholder="Descrição"
        value={description}
        onChangeText={setDescription}
        style={estilos.input}
      />
      <TextInput
        placeholder="Preço"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
        style={estilos.input}
      />
    <View style={estilos.linhaEntrada}>
  <TouchableOpacity
    style={[
      estilos.botao,
      !editingId ? estilos.botaoAtivo : estilos.botaoInativo
    ]}
    disabled={!!editingId}
    onPress={salvar}
  >
    <Text style={estilos.textoBotao}>Salvar</Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={[
      estilos.botao,
      editingId ? estilos.botaoAtivo : estilos.botaoInativo
    ]}
    disabled={!editingId}
    onPress={atualizar}
  >
    <Text style={estilos.textoBotao}>Atualizar</Text>
  </TouchableOpacity>
</View>


     <FlatList
  data={jogos}
  keyExtractor={(jogo) => String(jogo.id)}
  renderItem={({ item }) => (
    <View style={estilos.card}>
      <View style={estilos.cardHeader}>
        <Text style={estilos.cardTitle}>{item.title}</Text>

        <View style={estilos.actionButtons}>
          <Button title="E" onPress={() => editarTarefa(item.id)} />
          <Button
            title="X"
            color="#b91c1c"
            onPress={() => excluir(item.id)}
          />
        </View>
      </View>

      <Text style={estilos.slug}>Slug: {item.slug}</Text>
      <Text style={estilos.description}>{item.description}</Text>
      <Text style={estilos.price}>Preço: R$ {String(item.price)}</Text>
    </View>
  )}
/>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: "#f2f2f2",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 10,
    backgroundColor: "#fff",
  },

  linhaEntrada: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    marginBottom: 12,
  },

  // CARD DOS JOGOS
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#ddd",

    // sombra leve
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },

  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
  },

  actionButtons: {
    flexDirection: "row",
    gap: 6,
  },

  slug: {
    color: "#555",
    fontStyle: "italic",
    marginBottom: 4,
  },

  description: {
    marginBottom: 4,
    color: "#444",
  },

  price: {
    fontWeight: "bold",
    color: "#333",
  },
  botao: {
  flex: 1,
  paddingVertical: 12,
  borderRadius: 8,
  alignItems: "center",
},

botaoAtivo: {
  backgroundColor: "#007bff", // azul
},

botaoInativo: {
  backgroundColor: "#bbb", // cinza
},

textoBotao: {
  color: "#fff",
  fontWeight: "bold",
  fontSize: 16,
},
});