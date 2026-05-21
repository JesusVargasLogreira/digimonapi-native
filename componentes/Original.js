import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    Image,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    ActivityIndicator,
    Alert,
} from 'react-native';

export default function AdivinaDigimon() {

    const [digimon, setDigimon] = useState(null);

    const [respuesta, setRespuesta] = useState('');

    const [puntos, setPuntos] = useState(0);

    const [cargando, setCargando] = useState(true);

    const obtenerDigimon = async () => {

        try {

            setCargando(true);

            const res = await fetch(
                'https://digimon-api.vercel.app/api/digimon'
            );

            const data = await res.json();

            const random =
                data[Math.floor(Math.random() * data.length)];

            setDigimon(random);

            setRespuesta('');

        } catch (error) {

            console.log(error);

        } finally {

            setCargando(false);
        }
    };

    useEffect(() => {

        obtenerDigimon();

    }, []);

    const verificarRespuesta = () => {

        if (!digimon) return;

        const correcta =
            respuesta.trim().toLowerCase() ===
            digimon.name.toLowerCase();

        if (correcta) {

            setPuntos(puntos + 1);

            Alert.alert(
                'Correcto',
                `Era ${digimon.name}`
            );

        } else {

            Alert.alert(
                'Incorrecto',
                `Era ${digimon.name}`
            );
        }

        obtenerDigimon();
    };


    const revelarPista = () => {
        Alert.alert(
            `${digimon.name}`
        )
    }

    if (cargando) {

        return (
            <View style={styles.loader}>

                <ActivityIndicator size="large" />

            </View>
        );
    }

    return (

        <View style={styles.container}>

            <Text style={styles.titulo}>
                ¿Quién es ese Digimon?
            </Text>

            <Text style={styles.puntos}>
                Puntos: {puntos}
            </Text>

            {digimon && (

                <Image
                    source={{ uri: digimon.img }}
                    style={styles.imagen}
                    blurRadius={5}
                />

            )}

            <TextInput
                placeholder="Escribe el nombre"
                value={respuesta}
                onChangeText={setRespuesta}
                style={styles.input}
            />

            <TouchableOpacity
                style={styles.boton}
                onPress={verificarRespuesta}
            >

                <Text style={styles.textoBoton}>
                    Verificar
                </Text>

            </TouchableOpacity>

            <TouchableOpacity
                style={styles.botonSecundario}
                onPress={revelarPista}
            >
                <Text style={styles.textoBoton}>Pista</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.botonSecundario}
                onPress={obtenerDigimon}
            >

                <Text style={styles.textoBoton}>
                    Saltar
                </Text>

            </TouchableOpacity>

        </View>
    );
}

const styles = StyleSheet.create({

    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#f2f2f2',
    },

    titulo: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 10,
        textAlign: 'center',
    },

    puntos: {
        fontSize: 20,
        marginBottom: 20,
    },

    imagen: {
        width: 220,
        height: 220,
        resizeMode: 'contain',
        marginBottom: 20,
    },

    input: {
        width: '100%',
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#ccc',
        marginBottom: 15,
        fontSize: 18,
    },

    boton: {
        backgroundColor: '#2563eb',
        width: '100%',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 10,
    },

    botonSecundario: {
        backgroundColor: '#6b7280',
        width: '100%',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 10,
    },

    textoBoton: {
        color: 'white',
        fontSize: 18,
        fontWeight: 'bold',
    },

    loader: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

});