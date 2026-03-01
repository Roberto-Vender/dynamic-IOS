import { View, Text, Image } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { ImageBackground } from 'expo-image';

export default function Profile() {
  const {
    firstName,
    lastName,
    middleName,
    suffix,
    age,
    email,
    day,
    month,
    year,
    number,
  } = useLocalSearchParams();

  return (
    <ImageBackground 
    source={require('../../assets/images/bg.png')}
            style={{ flex: 1, justifyContent: 'center' }} 
          >
    <View style={{  width: '100%', height: '100%', paddingTop: 30 }}>
      <Image source={require('../../assets/images/profile.png')}
      style={{width: 200, height: 200, borderRadius: 200, alignSelf: 'center' }}/>
      <Text style={{ color: '#333', fontSize: 20, marginTop: 20, backgroundColor: '#ffffff', borderRadius: 12, width: '85%', marginLeft: 20, padding: 10, shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4, elevation: 3 }}>First Name: {firstName}</Text>
      <Text style={{ color: '#333', fontSize: 20, marginTop: 15, backgroundColor: '#ffffff', borderRadius: 12, width: '85%', marginLeft: 20, padding: 10, shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4, elevation: 3 }}>Last Name: {lastName}</Text>
      <Text style={{ color: '#333', fontSize: 20, marginTop: 15, backgroundColor: '#ffffff', borderRadius: 12, width: '85%', marginLeft: 20, padding: 10, shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4, elevation: 3 }}>Middle Name: {middleName}</Text>
      <Text style={{ color: '#333', fontSize: 20, marginTop: 15, backgroundColor: '#ffffff', borderRadius: 12, width: '85%', marginLeft: 20, padding: 10, shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4, elevation: 3 }}>Email: {email}</Text>
      <Text style={{ color: '#333', fontSize: 20, marginTop: 15, backgroundColor: '#ffffff', borderRadius: 12, width: '85%', marginLeft: 20, padding: 10, shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4, elevation: 3 }}>Contact Number: {number}</Text>
      <Text style={{ color: '#333', fontSize: 20, marginTop: 15, backgroundColor: '#ffffff', borderRadius: 12, width: '85%', marginLeft: 20, padding: 10, shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4, elevation: 3 }}>Suffix: {suffix}</Text>
      <Text style={{ color: '#333', fontSize: 20, marginTop: 15, backgroundColor: '#ffffff', borderRadius: 12, width: '85%', marginLeft: 20, padding: 10, shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4, elevation: 3 }}>Age: {age}</Text>
      <Text style={{ color: '#333', fontSize: 20, marginTop: 15, backgroundColor: '#ffffff', borderRadius: 12, width: '85%', marginLeft: 20, padding: 10, shadowColor: '#000', shadowOpacity: 0.1, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4, elevation: 3 }}>Birthday: {day}/{month}/{year}</Text>
      
    </View>
    </ImageBackground>

  );
}