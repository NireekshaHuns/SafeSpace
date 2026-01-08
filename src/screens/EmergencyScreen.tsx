import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import SOSButton from '../components/SOSButton';

const EmergencyScreen = () => {
  const handleEmergency = (location: {latitude: number; longitude: number}) => {
    console.log('Emergency activated at:', location);
    // Later: send to backend, notify contacts
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Emergency SOS</Text>
        <Text style={styles.description}>
          Tap the button below to activate emergency alert
        </Text>

        <SOSButton onEmergency={handleEmergency} />

        <Text style={styles.info}>
          This will:
          {'\n'}- Get your current location
          {'\n'}- Send alert to emergency contacts
          {'\n'}- Share your GPS coordinates
        </Text>
      </View>

      <View style={styles.quickContacts}>
        <Text style={styles.sectionTitle}>Quick Call</Text>
        <TouchableOpacity style={styles.contactButton}>
          <Text style={styles.contactButtonText}>Police - 911</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.contactButton}>
          <Text style={styles.contactButtonText}>Women's Helpline</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
  },
  description: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 40,
  },
  info: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 30,
  },
  quickContacts: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: -2},
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
  },
  contactButton: {
    backgroundColor: '#8B5CF6',
    padding: 16,
    borderRadius: 8,
    marginBottom: 10,
  },
  contactButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default EmergencyScreen;
