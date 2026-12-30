package com.medcoel.app;

import android.graphics.Color;
import android.os.Bundle;
import android.webkit.WebView;
import androidx.activity.EdgeToEdge;
import androidx.activity.OnBackPressedCallback;
import androidx.activity.SystemBarStyle;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        // Tampilan MEDCOEL selalu terang, jadi ikon status bar harus gelap walau HP memakai mode gelap.
        SystemBarStyle bars = SystemBarStyle.light(Color.TRANSPARENT, Color.TRANSPARENT);
        EdgeToEdge.enable(this, bars, bars);

        // Tanpa ini, Back menutup aplikasi dari halaman mana pun, termasuk saat mengerjakan soal.
        // Aturannya ada di src/components/NativeBack.jsx.
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                WebView web = getBridge() == null ? null : getBridge().getWebView();
                if (web == null) {
                    moveTaskToBack(true);
                    return;
                }
                web.evaluateJavascript("window.medcoelBack ? window.medcoelBack() : 'exit'", (result) -> {
                    if (!"\"handled\"".equals(result)) moveTaskToBack(true);
                });
            }
        });
    }
}
