import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  StatusBar,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
  const [item, setItem] = useState('');
  const [categoria, setCategoria] = useState('');
  const [lista, setLista] = useState([]);

  // Carrega os dados salvos quando o app abre
  useEffect(() => {
    carregarDados();
  }, []);

  // Salva os dados sempre que a lista muda
  useEffect(() => {
    salvarDados();
  }, [lista]);

  const carregarDados = async () => {
    try {
      const dados = await AsyncStorage.getItem('@lista_compras');
      if (dados !== null) {
        setLista(JSON.parse(dados));
      }
    } catch (error) {
      console.log('Erro ao carregar:', error);
    }
  };

  const salvarDados = async () => {
    try {
      await AsyncStorage.setItem('@lista_compras', JSON.stringify(lista));
    } catch (error) {
      console.log('Erro ao salvar:', error);
    }
  };

  const adicionarItem = () => {
    if (item.trim() === '') {
      Alert.alert('Atenção', 'Digite o nome do item!');
      return;
    }

    const novoItem = {
      id: Date.now().toString(),
      nome: item,
      categoria: categoria.trim() === '' ? 'Geral' : categoria,
      comprado: false,
    };

    setLista([...lista, novoItem]);
    setItem('');
    setCategoria('');
  };

  const marcarComprado = (id) => {
    const novaLista = lista.map((item) => {
      if (item.id === id) {
        return { ...item, comprado: !item.comprado };
      }
      return item;
    });
    setLista(novaLista);
  };

  const excluirItem = (id) => {
    Alert.alert('Excluir', 'Deseja excluir este item?', [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Sim',
        onPress: () => {
          const novaLista = lista.filter((item) => item.id !== id);
          setLista(novaLista);
        },
      },
    ]);
  };

  const limparLista = () => {
    if (lista.length === 0) return;
    Alert.alert('Limpar Lista', 'Deseja apagar todos os itens?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Sim', onPress: () => setLista([]) },
    ]);
  };

  // Contadores
  const totalComprados = lista.filter((i) => i.comprado).length;
  const totalPendentes = lista.length - totalComprados;

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <TouchableOpacity
        style={styles.itemTexto}
        onPress={() => marcarComprado(item.id)}
      >
        <Text
          style={[
            styles.nomeItem,
            item.comprado && styles.itemComprado,
          ]}
        >
          {item.nome}
        </Text>
        <Text style={styles.categoriaItem}>{item.categoria}</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.botaoExcluir}
        onPress={() => excluirItem(item.id)}
      >
        <Text style={styles.textoExcluir}>X</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2c3e50" />
      <View style={styles.header}>
        <Text style={styles.titulo}>🛒 Lista de Compras</Text>
      </View>

      <View style={styles.contadores}>
        <Text style={styles.contadorTexto}>
          Pendentes: {totalPendentes} | Comprados: {totalComprados}
        </Text>
      </View>

      <View style={styles.formulario}>
        <TextInput
          style={styles.input}
          placeholder="Nome do item"
          value={item}
          onChangeText={setItem}
        />
        <TextInput
          style={styles.input}
          placeholder="Categoria (opcional)"
          value={categoria}
          onChangeText={setCategoria}
        />
        <TouchableOpacity style={styles.botaoAdd} onPress={adicionarItem}>
          <Text style={styles.textoBotao}>Adicionar Item</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={lista}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        style={styles.lista}
        ListEmptyComponent={
          <Text style={styles.listaVazia}>Nenhum item na lista</Text>
        }
      />

      {lista.length > 0 && (
        <TouchableOpacity style={styles.botaoLimpar} onPress={limparLista}>
          <Text style={styles.textoBotao}>Limpar Lista</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ecf0f1',
  },
  header: {
    backgroundColor: '#2c3e50',
    paddingTop: 50,
    paddingBottom: 20,
    alignItems: 'center',
  },
  titulo: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
  },
  contadores: {
    padding: 10,
    backgroundColor: '#34495e',
    alignItems: 'center',
  },
  contadorTexto: {
    color: '#fff',
    fontSize: 14,
  },
  formulario: {
    padding: 15,
    backgroundColor: '#fff',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#bdc3c7',
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
    fontSize: 16,
  },
  botaoAdd: {
    backgroundColor: '#27ae60',
    padding: 12,
    borderRadius: 5,
    alignItems: 'center',
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  lista: {
    flex: 1,
    paddingHorizontal: 15,
  },
  item: {
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    marginBottom: 8,
    borderRadius: 5,
    borderLeftWidth: 5,
    borderLeftColor: '#3498db',
  },
  itemTexto: {
    flex: 1,
  },
  nomeItem: {
    fontSize: 16,
    color: '#2c3e50',
  },
  itemComprado: {
    textDecorationLine: 'line-through',
    color: '#95a5a6',
  },
  categoriaItem: {
    fontSize: 12,
    color: '#7f8c8d',
    marginTop: 3,
    fontStyle: 'italic',
  },
  botaoExcluir: {
    backgroundColor: '#e74c3c',
    width: 30,
    height: 30,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoExcluir: {
    color: '#fff',
    fontWeight: 'bold',
  },
  listaVazia: {
    textAlign: 'center',
    color: '#95a5a6',
    marginTop: 30,
    fontSize: 16,
  },
  botaoLimpar: {
    backgroundColor: '#e67e22',
    padding: 12,
    margin: 15,
    borderRadius: 5,
    alignItems: 'center',
  },
});
