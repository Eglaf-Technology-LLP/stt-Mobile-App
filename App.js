import React from 'react';
import Navigation from './src/navigation/Navigation';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/es/integration/react';
import configureStore from './src/redux/store';
import 'react-native-gesture-handler';
const { persistor, store } = configureStore();
import {useAuth0, Auth0Provider} from 'react-native-auth0';
const App = () => {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor}>
        <Navigation />
      </PersistGate>
    </Provider>
    // <Auth0Provider domain={"dev-3yjin90z.us.auth0.com"} clientId={"Mrv3Wd6tmEnvpkBOxyg8kYfpygFJh3EG"}>
    // <Provider store={store}>
    //   <PersistGate persistor={persistor}>
    //     <Navigation />
    //   </PersistGate>
    // </Provider>
    // </Auth0Provider>
  );
};



export default App;
