// Yıldız Akıncısı — Android TV kabuğu. Oyunun kendisi assets/web içinde (three.js ile 3B);
// derleme sırasında plugins/tv.js onu android/app/src/main/assets/web klasörüne kopyalar.
import React, { useEffect, useRef } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { WebView } from 'react-native-webview';
import * as Speech from 'expo-speech';

const OYUN = 'file:///android_asset/web/index.html';

export default function App() {
  const web = useRef(null);

  useEffect(() => {
    const alt = BackHandler.addEventListener('hardwareBackPress', () => {
      web.current && web.current.injectJavaScript('window.geri && window.geri(); true;');
      return true;
    });
    return () => alt.remove();
  }, []);

  function mesaj(e) {
    let v;
    try { v = JSON.parse(e.nativeEvent.data); } catch (h) { return; }
    if (v.cik) { Speech.stop(); BackHandler.exitApp(); return; }
    if (v.soyle) {
      if (v.kes) Speech.stop();
      Speech.speak(String(v.soyle), { language: 'tr-TR', rate: 1.05 });
    }
  }

  return (
    <View style={stil.kap}>
      <StatusBar hidden />
      <WebView
        ref={web}
        source={{ uri: OYUN }}
        originWhitelist={['*']}
        allowFileAccess
        allowFileAccessFromFileURLs
        allowUniversalAccessFromFileURLs
        javaScriptEnabled
        domStorageEnabled
        mediaPlaybackRequiresUserAction={false}
        androidLayerType="hardware"
        setSupportMultipleWindows={false}
        overScrollMode="never"
        onMessage={mesaj}
        style={stil.kap}
      />
    </View>
  );
}

const stil = StyleSheet.create({ kap: { flex: 1, backgroundColor: '#05030f' } });
