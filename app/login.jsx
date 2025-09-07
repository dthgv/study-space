import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import  { sha256 } from 'react-native-sha256';
import { router } from 'expo-router';
import { user } from './database.jsx'



export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({ email: '', password: '' });
    const [encEmail, setEncEmail] = useState('')
    const [encPassword, setEncPassword] = useState('')

    const validate = () => {
        let valid = true;
        let newErrors = { email: '', password: '' };

        if (!email) {
        newErrors.email = 'Email is required for the login'
        valid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        newErrors.email = 'Enter a valid email address you '
        valid = false;
        }

        if (!password) {
        newErrors.password = 'Password is required to continue'
        valid = false;
        }

        setErrors(newErrors);
        return valid;
    };

    const submit = () => {

        if (validate()) {
            Alert.alert('Login successful');
            router.replace('/');
        }
    };

    return (
        <View style={styles.container}>
        <Text style={styles.title}>Login (just type a random email sir and then type random password)</Text>

        <TextInput
            style={styles.input}
            placeholder='Email'
            keyboardType='email-address'
            value={email}
            onChangeText={setEmail}
        />
        {errors.email ? <Text style={styles.error}>{errors.email}</Text> : null}

        <TextInput
            style={styles.input}
            placeholder='Password'
            secureTextEntry
            value={password}
            onChangeText={setPassword}
        />
        {errors.password ? <Text style={styles.error}>{errors.password}</Text> : null}

        <TouchableOpacity style={styles.button} onPress={submit}>
            <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
        </View>
    );
    }

const styles = StyleSheet.create({
container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#e4dfdff7',
    padding: 20,
},
title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
},
input: {
    width: '100%',
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    marginBottom: 10,
},
error: {
    color: 'red',
    fontSize: 14,
    marginBottom: 8,
    alignSelf: 'flex-start',
},
button: {
    width: '100%',
    height: 50,
    backgroundColor: '#007BFF',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    marginTop: 10,
},
buttonText: {
    color: 'white',
    fontWeight: 'bold',
}
});