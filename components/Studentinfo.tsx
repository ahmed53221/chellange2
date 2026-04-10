import {Image, ImageSourcePropType, StyleSheet, Text, View} from 'react-native'

type Props = {
    name: string;
    position: string;
    desc: string;
    image: ImageSourcePropType;
};

export default function Studentinfo({name, position, image,desc}: Props) {
    return (
        <View style={styles.card}>
            <Image source={image} style={styles.img}/>

            <View style={styles.info}>
                <Text style={styles.name}>{name}</Text>
                <Text>{position}</Text>
                <Text>{desc}</Text>
            </View>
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