import React, {useState} from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
  Vibration,
  ActivityIndicator,
} from 'react-native';
import Geolocation from '@react-native-community/geolocation';

interface SOSButtonProps {
  onEmergency?: (location: {latitude: number; longitude: number}) => void;
}

const SOSButton = ({onEmergency}: SOSButtonProps) => {
  const [isActivating, setIsActivating] = useState(false);

  const getCurrentLocation = (): Promise<{latitude: number; longitude: number}> => {
    return new Promise((resolve, reject) => {
      Geolocation.getCurrentPosition(
        position => {
          const {latitude, longitude} = position.coords;
          resolve({latitude, longitude});
        },
        error => {
          reject(error);
        },
        {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
      );
    });
  };

  const handleSOSPress = () => {
    Alert.alert(
      'Activate Emergency SOS',
      'This will alert your emergency contacts and share your location. Continue?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Activate SOS',
          style: 'destructive',
          onPress: activateSOS,
        },
      ],
    );
  };

  const activateSOS = async () => {
    try {
      setIsActivating(true);

      // Vibrate to give feedback
      Vibration.vibrate([0, 500, 200, 500]);

      // Get current location
      const location = await getCurrentLocation();

      // Call the callback if provided
      if (onEmergency) {
        onEmergency(location);
      }

      setIsActivating(false);

      Alert.alert(
        'SOS Activated!',
        `Emergency alert sent!\nLocation: ${location.latitude.toFixed(
          4,
        )}, ${location.longitude.toFixed(4)}`,
      );
    } catch (error) {
      setIsActivating(false);
      Alert.alert(
        'Location Error',
        'Could not get your location. Please check location permissions in Settings.',
      );
    }
  };

  return (
    <TouchableOpacity
      style={[styles.sosButton, isActivating && styles.sosButtonActive]}
      onPress={handleSOSPress}
      disabled={isActivating}
      activeOpacity={0.7}>
      {isActivating ? (
        <ActivityIndicator size="large" color="#FFFFFF" />
      ) : (
        <Text style={styles.sosButtonText}>SOS</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  sosButton: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#DC2626',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  sosButtonActive: {
    backgroundColor: '#991B1B',
  },
  sosButtonText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
});

export default SOSButton;
