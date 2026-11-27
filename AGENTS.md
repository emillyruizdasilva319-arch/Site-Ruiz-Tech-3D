# Ruiz Tech 3D — landing page

Landing page de uma página só (React + Vite) para impressão 3D personalizada:
entrada com peça 3D que gira conforme o scroll, galeria de exemplos, processo,
orçamento sob medida e rodapé com link do Instagram.

## Rodar

```bash
docker compose -f docker-compose.base44.yml up -d --build
```

O serviço `web` roda `npm install` + `vite` (dev server com hot reload) na porta
3000 do host, com o código montado de `${BASE44_PROJECT_ROOT}` e `node_modules`
em volume nomeado.

## Onde editar o conteúdo

- `src/data/site.js` — **fotos dos anúncios**, textos da galeria, link do
  Instagram, frases do rodapé e passos do "Como funciona". Trocar uma imagem é
  só substituir a URL (ou usar um arquivo em `public/`, ex.: `/foto.jpg`).
- `src/components/` — uma seção por arquivo (Nav, Hero, PhotoStrip, Showcase,
  Steps, Quote, Footer) e `Piece3D.jsx` para a peça 3D (three.js via
  @react-three/fiber).
- `src/styles/global.css` — paleta (`--blue-800`, `--cobalt`, `--cyan`),
  tipografia, traços brancos e animações.

## Notas

- As imagens são do Pexels (URLs externas) apenas como exemplo; devem ser
  substituídas por fotos reais das peças da Ruiz Tech 3D.
- O botão "Solicitar orçamento técnico" abre `site.contactLink` em nova aba
  (hoje o Instagram). Não há backend: o formulário não persiste dados.
- A peça 3D usa WebGL; se o navegador não suportar, aparece um gradiente de
  fallback em `.piece__fallback`.
- `vite.config.js` só muda o `hmr.clientPort` quando `BASE44_PREVIEW_MODE === '1'`
  (preview atrás do proxy https). Sem a variável, o comportamento é o padrão.
- Verificação: `curl http://localhost:3000/` deve devolver 200 e
  `docker compose -f docker-compose.base44.yml ps` deve mostrar `healthy`.
