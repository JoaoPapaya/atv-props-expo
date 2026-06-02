import { FlatList, View, StyleSheet } from 'react-native';
import Post from './componentes/Post';

const posts = [
    {  
      id: 1,
      titulo: "Viagem para Londres",
      desc: 'yipee',
      data: '21/05/26',
      image: 'https://preview.redd.it/2xyzzkf0ys6f1.png?auto=webp&s=cce28c930787ee7d38b29d3aab6f665398976de2'
    },
    {
      id: 2,
      titulo: "Aprendendo React Native",
      desc: 'Minha cabeça dói e meus olhos ardem',
      data: '22/05/26',
      image: 'https://i.redd.it/3bslufnetome1.jpeg' 
    },
    {
      id: 3,
      titulo: "Meu primeiro App Mobile",
      desc: 'BEHOLD: ultragoogle',
      data: '23/05/26',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ5gtVQSPn3bcWFwl7MivMX-lp-hPivswzvqg&s'
    }
]

export default function App() {
  return (
    <FlatList
      data={posts}
      keyExtractor={item => item.id}
      renderItem={({item}) =>
        <Post 
          titulo={item.titulo}
          desc={item.desc}
          data={item.data}
          image={item.image}
        />
      }
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
  },
});