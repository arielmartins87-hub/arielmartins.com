# Fonte do site arielmartins.com

O Netlify publica o site sozinho a cada push no branch `main`: roda `node build.js`
e serve a pasta `dist/` (ver `netlify.toml`). Não há mais upload manual de zip.

Editar o conteúdo nos arquivos de dados, nunca no HTML gerado. Para conferir localmente (mesmas variáveis do `netlify.toml`):

    FORMER=1 HYBRID=1 node build.js

Gera `dist/` com as páginas nos cinco idiomas (EN, DE, FR, ES, PT), sitemap e robots,
e copia `og-image.png`, `favicon.png`, `favicon.ico` e o arquivo de verificação do
Google (`google4a21d1780b580084.html`) para a raiz.

| Arquivo | O que contém |
|---|---|
| `_content_full.json` | textos das páginas e os estudos de caso, nos cinco idiomas |
| `meta.json` | title, meta description, locale, rótulos do gráfico de rota |
| `form.json` | formulário (Netlify Forms, form `contact`) e páginas de confirmação |
| `privacy.json` | política de privacidade |
| `consent.json` | banner de consentimento |
| `_css_full.txt` | CSS base |
| `design.json`, `design.css` | layout A (escuro refinado) |
| `hybrid.css` | variante híbrida (miolo claro), ativada por `HYBRID=1` |
| `former.json` | textos "ex-Delegado", ativados por `FORMER=1` |
| `make_favicon.py` | gera favicon.png e favicon.ico |

O ID do GA4 está no topo de `build.js` (ou na variável de ambiente `GA4_ID`). Vazio desativa banner e tag.

Para desfazer uma publicação: no painel do Netlify, em Deploys, escolher um deploy anterior
e clicar em "Publish deploy", ou reverter o commit aqui.

## Acesso e publicação (17/12/2026)

O repositório é público: no plano grátis do Netlify, repositório privado só publica alterações de um único contribuidor vinculado à conta. O dono é `arielmartins87-hub`, e há um colaborador com acesso de escrita. Não guardar senhas, chaves nem dados pessoais aqui: tudo neste repositório fica visível.
