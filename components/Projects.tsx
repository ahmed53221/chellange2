import {Image, ImageSourcePropType, StyleSheet, Text, View} from 'react-native'

type Props = {
    
    image: ImageSourcePropType;
};

export default function Projects({image}: Props) {
    return (
        <View style={styles.card}>
            <Image source={image} style={styles.img}/>

            
        </View>
    );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: 'white',
    margin: 10,
    padding: 10,
    borderRadius: 10,
    alignItems: 'center',
  },
  img: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  info: {
    marginLeft: 10,
  },
  name: {
    fontWeight: 'bold',
  },
});