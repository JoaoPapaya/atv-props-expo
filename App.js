import { View, StyleSheet } from 'react-native';
import Post from './componentes/Post';

export default function App() {
  return (
    <View style={styles.container}>

      <Post titulo="Viagem para Londres" desc='yipee' image='https://preview.redd.it/2xyzzkf0ys6f1.png?auto=webp&s=cce28c930787ee7d38b29d3aab6f665398976de2'/>

      <Post titulo="Aprendendo React Native" desc='Minha cabeça dói e meus olhos ardem' image='https://i.redd.it/3bslufnetome1.jpeg' />

      <Post titulo="Meu primeiro App Mobile" desc='BEHOLD: ultragoogle' image='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5gtVQSPn3bcWFwl7MivMX-lp-hPivswzvqg&s' />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
  },
});