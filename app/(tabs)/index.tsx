import { router } from 'expo-router'
import { ImageBackground, Text, View, TextInput, Pressable } from 'react-native';
import { useState } from 'react';

export default function HomeScreen() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [middleName, setMiddleName] = useState('');
  const [suffix, setSuffix] = useState('');
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [age, setAge] = useState('');
  const [number, setNumber] = useState('');
  const [email, setEmail] = useState('');

  return (
    <ImageBackground 
      source={require('../../assets/images/bg.png')}
      style={{ flex: 1, justifyContent: 'center' }} 
    >
      <View style={{
        width: '90%', 
        height: '85%', 
        borderWidth: 2, 
        borderColor: 'black', 
        alignSelf: 'center', 
        backgroundColor: 'white', 
        borderRadius: 20,
        alignItems: 'center',
        paddingVertical: 15
      }}>
        <Text style={{ fontSize: 38, textAlign: 'center', marginTop: 10 }}>Information</Text>
        
        <TextInput 
          value={firstName}
          onChangeText={setFirstName}
          placeholder="First Name"
          maxLength={15}
          style={{
            borderBottomWidth: 2,
            borderColor: 'black',
            padding: 10,
            width: 280,
            marginTop: 20,
          }} 
        />

        <TextInput 
          value={lastName}
          onChangeText={setLastName}
          placeholder="Last Name"
          maxLength={15}
          style={{
            borderBottomWidth: 2,
            borderColor: 'black',
            padding: 10,
            width: 280,
            marginTop: 20,
          }} 
        />

        <TextInput  
          value={middleName}
          onChangeText={setMiddleName}
          placeholder="Middle Name"
          maxLength={10}
          style={{
            borderBottomWidth: 2,
            borderColor: 'black',
            padding: 10,
            width: 280,
            marginTop: 20,
          }} 
        />

        <TextInput  
          value={email}
          onChangeText={setEmail}
          placeholder="Email Address"
          maxLength={50}
          style={{
            borderBottomWidth: 2,
            borderColor: 'black',
            padding: 10,
            width: 280,
            marginTop: 20,
          }} 
        />

        <TextInput
          value={number}
          onChangeText={setNumber}
          placeholder="Contact Number"
          keyboardType="numeric"
          maxLength={11}
          style={{
            borderBottomWidth: 2,
            borderColor: 'black',
            padding: 10,
            width: 280,
            marginTop: 20,
          }}
        />

        <View style={{flexDirection: 'row', justifyContent: 'space-between', width: 280, marginTop: 20}}>
          <TextInput  
            value={suffix}
            onChangeText={setSuffix}
            placeholder="Suffix"
            maxLength={10}
            style={{
              borderBottomWidth: 2,
              borderColor: 'black',
              padding: 10,
              width: 130,
            }} 
          /> 

          <TextInput  
            value={age}
            onChangeText={setAge}
            placeholder="Age"
            keyboardType="numeric"
            maxLength={2}
            style={{
              borderBottomWidth: 2,
              borderColor: 'black',
              padding: 10,
              width: 130,
            }} 
          />
        </View>

        <Text style={{ marginTop: 25, fontSize: 16, fontWeight: '600', alignSelf: 'flex-start', marginLeft: 25 }}>Birthday</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: 280, marginTop: 5 }}>
          <TextInput
            placeholder="DD"
            keyboardType="numeric"
            maxLength={2}
            value={day}
            onChangeText={setDay}
            style={{ borderBottomWidth: 2, borderColor: 'black', width: 60, textAlign: 'center' }}
          />
          <TextInput
            placeholder="MM"
            keyboardType="numeric"
            maxLength={2}
            value={month}
            onChangeText={setMonth}
            style={{ borderBottomWidth: 2, borderColor: 'black', width: 60, textAlign: 'center' }}
          />
          <TextInput
            placeholder="YYYY"
            keyboardType="numeric"
            maxLength={4}
            value={year}
            onChangeText={setYear}
            style={{ borderBottomWidth: 2, borderColor: 'black', width: 100, textAlign: 'center' }}
          />
        </View>

        <Pressable
          onPress={() => router.push({
            pathname: "/profile",
            params:{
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
            },
          })}
          style={{
            backgroundColor: '#1877f2',
            width: 160,
            height: 50,
            marginTop: 35,
            borderRadius: 25,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <Text style={{ color: 'white', fontSize: 18, fontWeight: '700' }}>SUBMIT</Text>
        </Pressable>
      </View>
    </ImageBackground>
  );
}