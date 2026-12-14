# Portfólio de Gustavo Bessa

Site pessoal bilíngue em React. O português é o idioma padrão e a versão em inglês pode ser compartilhada com `?lang=en`.

## Desenvolvimento

```sh
npm ci
npm start
```

Abra [o preview local](http://localhost:3000/). Para compilar, rode `npm run build`. A saída fica em `build/`.

## Deploy no Dokploy

1. Crie uma **Application** chamada `aboutme` em **Projects**.
2. Em **General**, selecione o provedor **Git**. Use `https://github.com/gustabessa/aboutme.git` como URL, `main` como branch e `/` como **Build Path**. Selecione **Dockerfile** como build type, com **Dockerfile Path** `Dockerfile` e **Docker Context Path** `.`.
3. Em **Domains**, adicione `gustabessa.qbsoft.dev`, com **Path** `/` e **Container Port** `80`. Configure o DNS e habilite HTTPS no Dokploy.
4. Faça o deploy e confira a página inicial e a versão `/?lang=en#projetos`.

O Dockerfile compila o React e publica os arquivos estáticos com Nginx.
