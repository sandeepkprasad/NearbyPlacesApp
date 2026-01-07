import React, { useEffect, useState } from 'react';
import { View, Alert, NativeModules } from 'react-native';
import MapScreen from './MapScreen';

const { LocationModule } = NativeModules;

type Place = {
  id: string;
  name: string;
  lat: number;
  lng: number;
  distance: number;
};

const HomeScreen = () => {
  const [places, setPlaces] = useState<Place[]>([]);

  useEffect(() => {
    LocationModule.getNearbyPlaces()
      .then((data: any[]) => {
        setPlaces(data);
      })
      .catch((err: unknown) => {
        const msg = err instanceof Error ? err.message : 'Native error';
        Alert.alert('Error', msg);
      });
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <MapScreen places={places} />
    </View>
  );
};

export default HomeScreen;
