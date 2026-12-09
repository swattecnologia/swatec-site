# Deploy — Página de vendas Swatec (swatec.com.br)

Site estático (HTML/CSS/JS + imagens/vídeos) servido por **nginx** num container.
Hospedagem: VPS Hostinger + EasyPanel (mesmo projeto `swatec` da área de membros).

## 1. GitHub
Repositório: `github.com/swattecnologia/swatec-site` (branch `main`).
Deploy é feito a partir desse repositório.

## 2. App no EasyPanel
1. Projeto `swatec` → **+ Service** → **App**. Nome sugerido: `site`.
2. Aba **Source** → **GitHub** → repositório `swattecnologia/swatec-site`, branch `main`.
3. Aba **Build** → método **Dockerfile** (o `Dockerfile` da raiz já está pronto; nginx na porta 80).
4. **Deploy**. O container sobe servindo os arquivos estáticos.

## 3. Domínio (Traefik/SSL)
1. No app `site` → aba **Domains** → adicionar `swatec.com.br` (e `www.swatec.com.br`), porta **80**, **HTTPS/SSL** ligado (Let's Encrypt automático).
2. No **DNS da Hostinger** (hPanel → Domínios → DNS):
   - `A` `@` → **187.127.35.43** (IP do VPS)
   - `A` `www` → **187.127.35.43** (ou CNAME `www` → `swatec.com.br`)
3. Esperar propagar (minutos a algumas horas). O SSL é emitido sozinho.

## 4. Atualizações futuras
Fazer `git push` na branch `main` e clicar **Deploy** no app `site` do EasyPanel (deploy manual, como na área de membros).

## Observações
- O checkout dos botões aponta para a Kirvano: `https://pay.kirvano.com/b1b29e62-d99f-42c1-8fe8-c20c6b60b024`.
- "Entrar" aponta para `https://membros.swatec.com.br`.
- Pendências de conteúdo: trocar os 3 depoimentos placeholder por reais; vídeo de apresentação do YouTube já configurado (`dBcyzDL6-Ko`).
