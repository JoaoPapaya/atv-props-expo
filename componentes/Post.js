import { View, Image, Text, Button, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function Post(props) {

  const [curtidas, setCurtidas] = useState(0);
  const [curtiu, setCurtiu] = useState(false);
  const [favoritados, setFavoritados] = useState("❌");
  const [favoritou, setFavoritou] = useState(false);
  const [compart, setCompart ] = useState(0);
  const [comment, setComment ] = useState(0);
  const [ver, setVer] = useState(true);

  function curtir(){
    if(!curtiu){
      setCurtidas(curtidas + 1);
    }else{
      setCurtidas(curtidas - 1);      
    }
    setCurtiu(!curtiu);
  }
  function favoritar(){
    if(!favoritou){
      setFavoritados("✔️");
    }else{
      setFavoritados("❌");
    }
    setFavoritou(!favoritou);
  }
  function comentar(){
    const input = window.prompt("Digite Seu Comentário: ");
    setComment(comment + 1);
  }

  return (
    <View style={styles.card}>

      <Text style={styles.titulo}>
        {props.titulo}
      </Text>
      <Text style={styles.desc}>
        {props.data}
      </Text>

      <img src={props.image} height='500px'/>

      {ver && <Text style={styles.desc}>
        {props.desc}
      </Text>}

      <Text style={styles.curtidas}>
        ❤️ Curtidas: {curtidas}
      </Text>
      <Text style={styles.curtidas}>
        ⭐ Favorito: {favoritados}
      </Text>
      <Text style={styles.curtidas}>
        Compartilhados: {compart}       Comentários: {comment}
      </Text>  

      <Button
        title="Curtir"
        onPress={curtir}
      />
      <Button
        title="Favoritar"
        onPress={favoritar}
      />
      <Button
        title="Compartilhar"
        onPress={() => setCompart(compart + 1)}
      />
      <Button
        title="Comentar"
        onPress={comentar}
      />
      <Button
        title="Esconder Descrição"
        onPress={() => setVer(!ver)}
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