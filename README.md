# 🎮 Coleção de Jogos — PWA

App para gerir a tua coleção de jogos, a funcionar no **PC e no telemóvel** (instalável como app).

## Funcionalidades

- **Pesquisa automática** (Wikipédia): escreve o nome do jogo e a app preenche nome, capa e ano.
- **Fontes externas** na ficha: preços atuais do **PriceCharting** (usado/caixa/novo), resultados no **archive.org** e ligações rápidas para **Metacritic**, PriceCharting e archive.org.
  - Nota: a IMDb não cobre jogos (é cinema/séries — está na app Filmes & Séries).
- **Entrada manual** para tudo o resto (nome, plataforma, estado, ano, URL da capa).
- **Estados**: Quero · Tenho · Jogando · Terminado.
- **Filtros**: texto, plataforma, estado + ordenação (A–Z ou mais recentes).
- **Estatísticas rápidas**: total, a jogar, terminados.
- **Exportar / Importar JSON**: cópia de segurança e transferência da coleção entre dispositivos.
- **Offline**: a app abre e a coleção é visível sem internet (as capas ficam guardadas após primeira visualização).
- Dados guardados localmente no navegador (IndexedDB).

## Como correr

A app precisa de ser servida por HTTP (não basta abrir o ficheiro para instalar como app):

```bash
cd colecao-jogos
python3 -m http.server 8000
```

Depois abre <http://localhost:8000>.

Alternativa sem terminal: publica a pasta num serviço estático gratuito (Netlify Drop, GitHub Pages, Cloudflare Pages) e abre o link.

## Instalar como app

- **PC (Chrome / Edge)**: abre o site → ícone **Instalar** na barra de endereços (ou ⋙ → *Instalar app*).
- **Android (Chrome)**: menu ⋮ → **Instalar app** / *Adicionar ao ecrã inicial*.
- **iPhone / iPad (Safari)**: botão **Partilhar** → **Adicionar ao Ecrã Inicial**.

## Passar a coleção entre PC e telemóvel

Os dados ficam em cada dispositivo. Para os transferir:

1. No dispositivo de origem: ⚙️ Definições → **Exportar coleção** (fica um `.json`).
2. No destino: ⚙️ Definições → **Importar coleção** e escolhe o ficheiro.

A importação junta os jogos (não apaga os que já existem).

## Notas

- A pesquisa usa a Wikipédia: jogos muito obscuros podem não ter página — usa a aba *Dados do jogo*.
- Sem internet, a pesquisa não funciona; entrada manual e consulta da coleção funcionam sempre.
