import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity } from 'react-native';

export default function StudentsScreen() {
  return (
    <ScrollView style={styles.container}>
      
      
      <View style={styles.header}>
        <Image
          source={require('../../assets/images/avatar-4.png')}
          style={styles.avatar}
        />
      </View>

      
      <View style={styles.card}>
        <Text style={styles.name}>JOHN DOE</Text>
        <Text style={styles.position}>UI/UX Designer</Text>
        <Text style={styles.desc}>
          We re passionate about creating beautiful design for startups & leading brands
        </Text>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>HIRE HIM</Text>
        </TouchableOpacity>
      </View>

   
      <View style={styles.projectsHeader}>
        <Text style={styles.projectsTitle}>PROJECTS</Text>
        <TouchableOpacity>
          <Text style={styles.viewAll}>View All</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.projectsContainer}>
        <Image
          source={require('../../assets/images/project-1.png')}
          style={styles.projectImage}
        />
        <Image
          source={require('../../assets/images/project-2.png')}
          style={styles.projectImage}
        />
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },

  header: {
    backgroundColor: '#6bb6d6',
    height: 200,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },

  avatar: {
    width: 140,
    height: 140,
    resizeMode: 'contain',
    marginBottom: -40,
  },

  card: {
    backgroundColor: '#fff',
    marginHorizontal: 20,
    marginTop: 50,
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    elevation: 5,
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
  },

  position: {
    fontSize: 14,
    color: 'gray',
    marginVertical: 5,
  },

  desc: {
    textAlign: 'center',
    fontSize: 13,
    marginVertical: 10,
    color: '#555',
  },

  button: {
    backgroundColor: '#FFC107',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 20,
    marginTop: 10,
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  projectsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginTop: 20,
    alignItems: 'center',
  },

  projectsTitle: {
    fontWeight: 'bold',
  },

  viewAll: {
    color: '#FFC107',
    fontSize: 12,
  },

  projectsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },

  projectImage: {
    width: 150,
    height: 100,
    borderRadius: 10,
  },
});