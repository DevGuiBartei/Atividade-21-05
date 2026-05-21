import { StyleSheet, Text, View, TouchableOpacity, ImageBackground, TextInput } from "react-native";
import { useState } from 'react';
import { useNavigation } from "@react-navigation/native";

export default function Login() {
    const navigation = useNavigation()


    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")

    const comparando = () => {
        if (nome.length > 1 && senha.length > 1 && email.length > 1) {
            navigation.navigate("Home", {email: email})
        } else {
            alert("Email/senha ou nome não preenchidos!")
        }

    }


    return (
        <View style={styles.container}>

      


            <View style={styles.up}>
                <Text style={styles.text}> BEM VINDO DE VOLTA </Text> 

                <ImageBackground
                    source={require("../assets/images/33bba04cb8143b1a24bbd68769377b47.jpg")}
                    style={styles.image}
                ></ImageBackground>

            </View>


            <View style={styles.low}>
                <TextInput style={styles.InputOne} placeholder='DIGITE SEU NOME: ' value={nome} onChangeText={(value) => setNome(value)} />
                <TextInput style={styles.InputTwo} placeholder='DIGITE SUA EMAIL: ' value={email} onChangeText={(value) => setEmail(value)} /> 
                <TextInput style={styles.InputTwo} placeholder='DIGITE SUA SENHA: ' value={senha} onChangeText={(value) => setSenha(value)} />

                <TouchableOpacity style={styles.botOne}
                    onPress={comparando}>
                    <Text style={styles.textBtn}>CADASTRAR</Text>
                </TouchableOpacity>


                <TouchableOpacity style={styles.botTwo}
                    onPress={() => navigation.navigate("Login")}>
                    <Text style={styles.textBtn}> VOLTAR </Text>
                </TouchableOpacity>

            </View>



        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#9b2c2cff",
        
    },

    up: {
        flex: 1,
        backgroundColor: "#000",
    },

    text: {
        color: "#fff",
        justifyContent: 'center',
        alignItems: 'center',
        fontSize: 20
    },

    low: {
        flex: 1,
        backgroundColor: "#051650",
        borderTopLeftRadius: 18
    },

    InputOne: {
    alignItems: 'center',
    width: 320,
    height: 50,
    paddingLeft: 85,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#eee",
    borderBottomWidth: 8,
    marginVertical: 8,
    shadowOffset: { width: 0, height: 3}, // Deslocamento width: direita ou esquerda, heith: cima ou beixo
    shadowOpacity: 0.5, //Transparência
    shadowRadius: 3, 
    elevation: 5, 
    margin: 45,
    fontSize: 20,
    paddingLeft: 105,
    backgroundColor: "#6556c8ff"
    },

    InputTwo: {
    alignItems: 'center',
    paddingLeft: 85,
    width: 320,
    height: 50,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#eee",
    borderBottomWidth: 8,
    marginVertical: 8,
    shadowOffset: { width: 0, height: 3}, // Deslocamento width: direita ou esquerda, heith: cima ou beixo
    shadowOpacity: 0.5, //Transparência
    shadowRadius: 3, // Desfoque da sombra
    elevation: 5, 
    fontSize: 20,
    margin: 45,
    backgroundColor: "#6556c8ff"
    },

    botOne: {
    alignItems: 'center',
    width: 320,
    height: 50,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#eee",
    borderBottomWidth: 8,
    marginVertical: 8,
    shadowOffset: { width: 0, height: 3}, // Deslocamento width: direita ou esquerda, heith: cima ou beixo
    shadowOpacity: 0.5, //Transparência
    shadowRadius: 3, // Desfoque da sombra
    elevation: 5, 
    margin: 45,
    backgroundColor: "#6556c8ff",
    fontSize: 20
    },

    botTwo: {
    alignItems: 'center',
    width: 320,
    height: 50,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#eee",
    borderBottomWidth: 8,
    marginVertical: 8,
    shadowOffset: { width: 0, height: 3}, 
    shadowOpacity: 0.5, 
    shadowRadius: 3, 
    elevation: 5, 
    margin: 45,
    backgroundColor: "#6556c8ff"
    },

    textBtn: {
        fontSize: 20,
        alignItems: 'center'
    }
})

