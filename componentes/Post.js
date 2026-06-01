import { View, Text, Button, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function Post(props) {

  const [curtidas, setCurtidas] = useState(0);

  return (
    <View style={styles.card}>

      <Text style={styles.titulo}>
        {props.titulo}
      </Text>

      <img src={props.image} height='500px'/>

      <Text style={styles.desc}>
        {props.desc}
      </Text>

      <Text style={styles.curtidas}>
        ❤️ Curtidas: {curtidas}
      </Text>

      <Button
        title="Curtir"
        onPress={() => setCurtidas(curtidas + 1)}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    padding: 15,
    margin: 10,
    borderRadius: 10,
  },

  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  desc: {
    fontSize: 15,
    marginBottom: 10,
  },

  curtidas: {
    marginBottom: 10,
    fontSize: 16,
  },
});