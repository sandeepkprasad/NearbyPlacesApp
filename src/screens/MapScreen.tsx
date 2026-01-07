import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import MapView from 'react-native-maps';

type Place = {
  id: string;
  name: string;
  lat: number;
  lng: number;
  distance: number;
};

type Props = {
  places: Place[];
};

const MapScreen: React.FC<Props> = ({ places }) => {
  return (
    <View style={{ flex: 1 }}>
      {/* Google Map */}
      <MapView
        style={{ flex: 1 }}
        initialRegion={{
          latitude: 28.6139,
          longitude: 77.209,
          latitudeDelta: 0.1,
          longitudeDelta: 0.1,
        }}
      />

      {/* Fallback list */}
      <View style={styles.listContainer}>
        <Text style={styles.title}>Nearby Places</Text>

        <FlatList
          data={places}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.name}>{item.name}</Text>
              <Text>Distance: {item.distance} km</Text>
              <Text>
                Lat: {item.lat}, Lng: {item.lng}
              </Text>
            </View>
          )}
        />
      </View>
    </View>
  );
};

export default MapScreen;

const styles = StyleSheet.create({
  listContainer: {
    padding: 12,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  card: {
    padding: 10,
    marginBottom: 8,
    backgroundColor: '#eee',
    borderRadius: 6,
  },
  name: {
    fontWeight: 'bold',
  },
});
