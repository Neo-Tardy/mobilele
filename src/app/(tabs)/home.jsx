import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { COLORS, MobileHeader, SectionTitle, TruckImage } from '../../components/MobileUI';
import { useDriverData } from '../../context/DriverDataContext';
export default function Home() {
  const { expenses, advances } = useDriverData(); const expenseTotal=expenses.reduce((sum,item)=>sum+item.amount,0); const advanceTotal=advances.reduce((sum,item)=>sum+item.amount,0);
  return <View style={styles.page}><MobileHeader title="JOHN" accent="LLOYD CRUZ" /><ScrollView contentContainerStyle={styles.content}>
    <SectionTitle style={styles.assignment}>CURRENT ASSIGNMENT</SectionTitle>
    <View style={styles.assignmentCard}><Text style={styles.noTrip}>NO ACTIVE TRIP</Text><TruckImage style={styles.truck} /></View>
    <SectionTitle style={styles.week}>THIS WEEK</SectionTitle>
    <View style={styles.grid}><Stat value="4" label="Trips Done" /><Stat value="₱18,000" label="Net Pay" valueStyle={styles.green}/><Stat value={`₱${advanceTotal.toLocaleString()}`} label="Cash Advance" valueStyle={styles.yellow}/><Stat value={`₱${expenseTotal.toLocaleString()}`} label="Expenses" /></View>
  </ScrollView></View>;
}
function Stat({value,label,valueStyle}) { return <View style={styles.stat}><Text style={[styles.value,valueStyle]}>{value}</Text><Text style={styles.statLabel}>{label}</Text></View>; }
const styles=StyleSheet.create({page:{flex:1,backgroundColor:COLORS.bg},content:{padding:13,paddingBottom:28},assignment:{marginTop:18,marginLeft:10},assignmentCard:{height:237,backgroundColor:COLORS.navy,borderRadius:23,marginTop:19,paddingLeft:21,justifyContent:'center',overflow:'hidden'},noTrip:{fontSize:30,color:COLORS.orange,fontWeight:'800',letterSpacing:.8,marginTop:-3},truck:{position:'absolute',right:8,bottom:22,width:168,height:97,transform:[{scaleX:-1}]},week:{marginTop:22,marginLeft:9},grid:{marginTop:26,flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',gap:18},stat:{height:117,width:'45.2%',backgroundColor:'#fff',borderWidth:1,borderColor:'#222',borderRadius:14,padding:8},value:{fontSize:24,fontWeight:'800',letterSpacing:.5,marginTop:34},statLabel:{fontSize:18,fontWeight:'800',position:'absolute',left:9,bottom:17},green:{color:'#0AC21F'},yellow:{color:'#D0AC00'}});
