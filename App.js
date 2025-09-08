import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View, TextInput, Pressable, Image } from 'react-native';
import styles from "./src/styles/AppStyles";


export default function App() {
  const [name, setName] = React.useState('');
  const [image, setImage] = React.useState(require('./assets/img/peixe1.jpg'));  // Imagem padrão

  // Função para trocar a imagem conforme o nome digitado
  function trocarImagem() {
    if (name.toLowerCase() === 'peixe1') {
      setImage(require('./assets/img/peixe1.jpg'));
    } else if (name.toLowerCase() === 'peixe2') {
      setImage(require('./assets/img/peixe2.jpg'));
    } else if (name.toLowerCase() === 'peixe3') {
      setImage(require('./assets/img/peixe3.jpg'));
    } else {
      setImage(require('./assets/img/peixeerro.jpg')); 
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <Text style={styles.title}>Peixe Blu Blu</Text>
      <Image source={image} style={{ width: 200, height: 200 ,borderRadius: 15, borderWidth: 1, marginBottom: 15}} />

      

      <TextInput
        style={styles.input}
        onChangeText={(value) => setName(value)} 
        placeholder="Coloque o nome do peixe (peixe1, peixe2, peixe3)"
        placeholderTextColor="#6f5c77ff"

      />


      <Pressable style={styles.button} onPress={trocarImagem}>
        <Text style={styles.buttonText}>Selecionar</Text>
      </Pressable>

      
    </View>
  );
}
