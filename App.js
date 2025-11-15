import { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, Alert, Image } from 'react-native';
import MapView, {Marker} from 'react-native-maps';
import * as Location from 'expo-location';

export default function App() {

  const [location, setLocation] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect (() =>{
    getLocation()
  },[])

  async function getLocation() {
    try {
      setLoading(true)
      setError(null)

      let {status} = await Location.requestForegroundPermissionsAsync()
      if (status !== 'granted') {
        setError("Permiso de ubicacion denegado")
        setLoading(false)
        return
      }

      let lastKnown = await Location.getLastKnownPositionAsync({})
      if (lastKnown) {
        setLocation(lastKnown.coords)
        setLoading(false)
        return
      }

      let currentLocation = await Location.getCurrentPositionAsync({
        accuracy : Location.Accuracy.Balanced,
        maximumAge : 1000
      })

      setLocation(currentLocation.coords)
      setLoading(false)

    } catch (error) {
      console.log("Error" , error)
      setError(error.message)
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.loadingText}>📍 Obteniendo ubicación</Text>
        <Image
          source={{ uri: 'https://usagif.com/wp-content/uploads/gifs/globe-2.gif' }}
          style={styles.loadingGif}
        />
      </View>
    )
  }

  if (error || !location){
  return(
    <View style={styles.centerContainer}>
      <Text style={styles.errorText}>{error || 'error desconocido'}</Text>
      <TouchableOpacity style={styles.button} onPress={getLocation}>
        <Text style={styles.buttonText}>Reintentar encontrar ubicación</Text>
      </TouchableOpacity>
    </View>
  )
}


  return (
    <View style={styles.container}>
      <MapView 
        style={styles.map} 
        initialRegion={{
          latitude: location.latitude, 
          longitude: location.longitude, 
          latitudeDelta: 0.01,
          longitudeDelta: 0.01
          }}
          showsUserLocation = {false}
          showsMyLocationButton = {true}
        >
          <Marker
            coordinate={{
              latitude: location.latitude, 
              longitude: location.longitude
            }}
            
            title='Tu ubicación'
            description={`Lat:${location.latitude.toFixed(6)}, Lng: ${location.longitude.toFixed(6)}`}
            
          >
            <View style={styles.pinContainer}>
              <View style={styles.pinHead}>
                <Text style={styles.pinEmoji}>🦃</Text>
              </View>
              
            </View>
          </Marker>
      </MapView>
      <View style={styles.infoContainer}>
            <Text style={styles.infoTitle}>📍 Tu ubicación actual:</Text>
            <Text style={styles.infoText}>
              Lat: {location.latitude.toFixed(6)}
            </Text>
            <Text style={styles.infoText}>
              Long: {location.longitude.toFixed(6)}
            </Text>
          </View>
          <TouchableOpacity style={styles.refreshBtn} onPress={getLocation}>
            <Text style={styles.btnText}>🔄️  Actualizar ubicación</Text>
          </TouchableOpacity>
    </View>
  );

}
  
const styles = StyleSheet.create({
    loadingGif : {
      width: 100, 
      height: 100, 
      marginTop: 12
    },
    container: {
      flex: 1
    },
    centerContainer: {
      felx : 1,
      justifyContent: 'center',
      alignItems: 'center',
      padding : 20,
      backgroundColor: '#f5f5f5'
    },
    map: {
      flex: 1
    },
    loadingText: {
      fontSize: 18,
      color: '#333',
      fontWeight: '600'
    },
    errorText: {
      fontSize:16,
      color: '#e74',
      textAlign: 'center',
      marginBottom: 20
    },
    infoContainer:{
      position: 'absolute',
      top: 60,
      left: 20,
      right: 20,
      backgroundColor: 'white',
      padding: 15,
      borderRadius: 12,
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 2},
      shadowRadius: 3.84,
      shadowOpacity: 0.25,
      elevation: 5 
    },
    infoTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: '#555',
      marginBottom: 8,

    },
    infoText: {
      fontSize: 14,
      color: '#555',
      marginVertical: 2,
    },
    refreshBtn: {
      alignSelf: 'center',
      position: 'absolute',
      bottom: 40,
      backgroundColor: '#9cdcfe',
      paddingHorizontal: 30,
      paddingVertical: 20,
      borderRadius: 25,
      shadowColor: '#000',
      shadowOffset: {width: 0, height: 2},
      shadowOpacity: 0.25,
      shadowRadius: 3.84,
      elevation: 5
    },
    button: {
      backgroundColor: '#9cdcfe',
      paddingHorizontal: 30,
      paddingVertical: 15,
      borderRadius: 25
    },
    btnText: {
      color: 'black',
      fontSize: 16,
      fontWeight: 'bold'
    },
    buttonText: {
      color: 'black',
      fontSize: 16,
      fontWeight: 'bold'
    },

    pinContainer: {
    alignItems: 'center',
  },
  pinHead: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 4,
    borderWidth: 2,
    borderColor: '#333',
    marginBottom: 2,
  },
  pinEmoji: {
    fontSize: 20,
  },
  pinBody: {
    width: 4,
    height: 12,
    backgroundColor: '#333',
    borderRadius: 2,
  }
  })