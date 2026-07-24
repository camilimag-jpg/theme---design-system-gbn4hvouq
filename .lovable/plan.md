Plano de atualização da identidade de contato da Yesod Automation.

## O que será alterado

1. **Logo**
   - Subir a imagem enviada (`Yesod_Normal_Logo.png`) como asset da Lovable via CLI.
   - Substituir o ícone `Sparkles` + texto "Yesod." no `Nav` pela nova logo.
   - Substituir o ícone `Sparkles` + texto "Yesod Automation" no `Footer` pela nova logo.
   - Ajustar dimensões e contraste para fundo escuro/claro conforme necessário.

2. **E-mail**
   - Alterar todos os links `mailto:` de `contato@yesodautomation.com` para `camila@yesodautomation.com.br`.
   - Atualizar o texto visível do e-mail no `Footer`.

3. **WhatsApp**
   - Alterar o link `https://wa.me/` para `https://wa.me/551153063212` (formato internacional sem espaços, hífen ou sinal de +).
   - Manter o texto "WhatsApp" no `Footer`.

## Arquivos envolvidos

- `src/routes/index.tsx` — Nav, CTA e Footer.
- `src/routes/__root.tsx` — favicon (atualizar para a nova logo, sinal real de marca).
- `src/assets/yesod-logo.png.asset.json` — ponteiro do asset gerado.

## Entrega

Landing page com a nova logo aplicada no cabeçalho e rodapé, e-mail e WhatsApp atualizados em todos os pontos de contato.