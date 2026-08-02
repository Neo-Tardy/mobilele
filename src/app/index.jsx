import React, { useState } from 'react';
import { ActivityIndicator, Alert, Image, KeyboardAvoidingView, Platform, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { COLORS, TRUCK_LOGO } from '../components/MobileUI';

export default function LoginScreen() {
  const router = useRouter(); const { login } = useAuth();
  const [email, setEmail] = useState('driver@trucktrack.com'); const [password, setPassword] = useState('123456'); const [loading, setLoading] = useState(false);
  const submit = async () => { try { setLoading(true); await login(email, password); router.replace('/(tabs)/home'); } catch (e) { Alert.alert('Cannot log in', e.message); } finally { setLoading(false); } };
  return <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.page}>
    <View style={styles.content}>
      <Image source={{ uri: TRUCK_LOGO }} style={styles.logo} resizeMode="contain" />
      <Text style={styles.title}>Log in to TruckTrack</Text>
      <Text style={styles.label}>Email Address</Text><TextInput value={email} onChangeText={setEmail} autoCapitalize="none" keyboardType="email-address" style={styles.input} />
      <Text style={styles.label}>Password</Text><TextInput value={password} onChangeText={setPassword} secureTextEntry style={styles.input} />
      <Pressable disabled={loading} onPress={submit} style={styles.login}>{loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.loginText}>Log in</Text>}</Pressable>
      <Pressable onPress={() => Alert.alert('Password help', 'Contact your dispatcher to reset your password.')} style={styles.help}><Text style={styles.helpText}>Can’t log in?</Text></Pressable>
    </View>
  </KeyboardAvoidingView>;
}
const styles = StyleSheet.create({ page:{flex:1,backgroundColor:COLORS.bg,justifyContent:'center'}, content:{marginHorizontal:83,marginTop:-50}, logo:{width:76,height:48,alignSelf:'center',marginBottom:26}, title:{fontSize:21,fontWeight:'700',marginBottom:28,letterSpacing:.4}, label:{fontSize:18,fontWeight:'600',marginBottom:7}, input:{height:43,backgroundColor:'#E8E8E8',borderColor:'#BCBCBC',borderWidth:1,borderRadius:5,fontSize:17,paddingHorizontal:12,marginBottom:18}, login:{height:48,backgroundColor:COLORS.orange,borderRadius:5,alignItems:'center',justifyContent:'center',marginTop:3}, loginText:{color:'#fff',fontSize:20,fontWeight:'600'}, help:{alignSelf:'flex-end',marginTop:12}, helpText:{fontSize:18,color:'#38BDF8',fontWeight:'600'} });
