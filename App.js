import React from 'react'
import {View, Text, Image, StyleSheet } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import { FontAwesome5 } from '@expo/vector-icons';
import { Entypo } from '@expo/vector-icons';

export default function app() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image
          source={{ uri: 'https://avatars.githubusercontent.com/u/197295392?v=4' }}
          style={styles.profileImage}
        />

        <Text style={styles.nameText}>Dev Junior</Text>
        <Text style={styles.roleText}>Full stack developer</Text>

          <View style={styles.iconsContainer}>
          <AntDesign name="github" size={30} color="black" style={styles.icon} />
          <FontAwesome5 name="linkedin" size={30} color="black" style={styles.icon} />
          <Entypo name="mail" size={30} color="black" style={styles.icon} />
        </View>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Joao Stopiglia</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    backgroundColor: '#ffff',
    width: 300,
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'center',
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  nameText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  roleText: {
    fontSize: 16,
    color: 'gray',
    marginBottom: 20,
  },
   iconsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '60%',
  },
  icon: {
    marginHorizontal: 10,
  },
  footer: {
    position: 'absolute',
    bottom: 20,
  },
  footerText: {
    color: 'white',
    fontSize: 14,
  },
})