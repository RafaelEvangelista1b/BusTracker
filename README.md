# BusTracker

Aplicativo acadêmico de transporte público urbano. A tela apresenta um trajeto e duas linhas demonstrativas com dados fictícios.

Usa React, Vite, JavaScript, CSS, Capacitor, Splash Screen e Capacitor Assets. O app Android usa o identificador `com.bustracker.app`. A identidade visual combina um ônibus minimalista, azul principal `#2563EB`, azul secundário `#1E3A8A`, fundo `#F8FAFC` e destaque `#FBBF24`.

## Navegador

Com Node.js 22.12 ou posterior da série 22, execute:

```bash
npm ci
npm run dev
```

Abra o endereço exibido pelo Vite.

## Android

Use Android Studio com JDK 21 e Android SDK 35.

```bash
npm run build
npx cap sync android
npx cap open android
```

No Android Studio, selecione um emulador ou dispositivo e execute o app. A abertura usa a Splash Screen nativa, com fechamento automático após cerca de dois segundos. O Android 12 ou superior controla o tamanho e a máscara do ícone de abertura.

## Ícone e Splash Screen

Os PNGs de origem ficam em `assets/`. Execute o gerador oficial após alterá-los:

```bash
npx capacitor-assets generate --android
npm run build
npx cap sync android
```

## GitHub e APK

Crie pelo site do GitHub um repositório vazio chamado **BusTracker**. Copie a URL e execute:

```bash
git remote add origin URL_DO_REPOSITORIO
git push -u origin main
```

O workflow **Compilar APK Android** roda em cada push para `main` e também pode ser acionado em **Actions → Run workflow**. Após uma execução bem-sucedida, abra a execução, baixe o artefato **meu-aplicativo-apk** e extraia `app-debug.apk`. Abra o arquivo no Android e, se solicitado, permita a instalação pela origem usada para abrir o APK.
