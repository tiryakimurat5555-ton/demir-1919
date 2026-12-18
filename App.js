// Canavar Labirenti — Android TV kabuğu.
// Oyunun kendisi src/oyunHtml.js içindeki HTML'dir (oyun/oyun.html'den üretilir).
// Bu dosya yalnız WebView'i açar, kumandanın Geri tuşunu oyuna iletir ve
// oyunun konuşma isteklerini telefonun / televizyonun konuşma motoruna verir.
import React, { useEffect, useRef } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';
import * as Speech from 'expo-speech';
import { StatusBar } from 'expo-status-bar';
import OYUN_HTML from './src/oyunHtml';

export default function App() {
  const wv = useRef(null);

  useEffect(() => {
    const abone = BackHandler.addEventListener('hardwareBackPress', () => {
      if (wv.current) wv.current.injectJavaScript('window.geri && window.geri(); true;');
      return true;
    });
    return () => abone.remove();
  }, []);

  const mesaj = (e) => {
    let v;
    try { v = JSON.parse(e.nativeEvent.data); } catch (_) { return; }
    if (v.soyle !== undefined) {
      if (v.kes !== false) Speech.stop();
      Speech.speak(String(v.soyle), { language: 'tr-TR', rate: 1.0 });
    }
    if (v.cik) {
      Speech.stop();
      BackHandler.exitApp();
    }
  };

  const odakla = () => {
    if (wv.current && wv.current.requestFocus) wv.current.requestFocus();
  };

  return (
    <View style={stil.kap}>
      <StatusBar hidden />
      <WebView
        ref={wv}
        source={{ html: OYUN_HTML, baseUrl: 'https://canavar-labirenti.local/' }}
        originWhitelist={['*']}
        javaScriptEnabled
        domStorageEnabled
        mediaPlaybackRequiresUserAction={false}
        allowsInlineMediaPlayback
        onMessage={mesaj}
        onLoadEnd={odakla}
        focusable
        hasTVPreferredFocus
        androidLayerType="hardware"
        style={stil.kap}
      />
    </View>
  );
}

const stil = StyleSheet.create({
  kap: { flex: 1, backgroundColor: '#000' },
});
