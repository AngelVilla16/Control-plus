import * as SecureStore from 'expo-secure-store';
import { useEffect } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    View
} from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import ObtenerHistorial from '../../services/historial';
 

export default function Historial(){
    const getHistorial = async ()=>{
        try{
            const token:any = await SecureStore.getItemAsync('user_token');
            const data = await ObtenerHistorial(token);
            return data;
        }
        catch(error:any){
            console.error("Error al traer el historial: ", error);
        }
    }

    useEffect(()=>{
        getHistorial();
    },[])

    return(
        <ScrollView>
            <SafeAreaProvider style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.title}>Historial de sus ultimas mediciones</Text>
                </View>
               
                <View>

                </View>
            </SafeAreaProvider>
        </ScrollView>
    );    
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        padding:16,
        justifyContent:'center',
        gap:32,
    },
    header:{
        marginTop:28,
        textAlign:'left',
    
    },
    title:{
        color:'#1E5F8E',
        fontSize:22,
        fontWeight:'bold',
        marginTop:18,
        textAlign:'center'
    },
   
    
});