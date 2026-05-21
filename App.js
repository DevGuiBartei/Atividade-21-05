import { NavigationContainer } from "@react-navigation/native"; // componente que vai envolver a navegação do aplicador
import { createNativeStackNavigator } from "@react-navigation/native-stack"; // importa a função para criar um navegador de pilha

import Home from "./src/pages/Home.js"
import Cadastro from "./src/pages/Cadastro.js"
import Login from "./src/pages/Login.js"


const Stack = createNativeStackNavigator(); 

export default function App() {


    return (
      <NavigationContainer>
        <Stack.Navigator initialRouteName="Login">
          <Stack.Screen name="Home" component={Home} />
          <Stack.Screen name="Cadastro" component={Cadastro} />
          <Stack.Screen name="Login" component={Login} />
        </Stack.Navigator>
      </NavigationContainer>
    );
}