# Instruções para Upload da Calculadora Torrente no GitHub

## Passo a Passo para Criar o Repositório no GitHub

### 1. Acesse o GitHub
- Vá para [github.com](https://github.com)
- Faça login na sua conta **FinancasComTorrente**

### 2. Crie um Novo Repositório
- Clique no botão **"New"** (verde) ou no ícone **"+"** no canto superior direito
- Selecione **"New repository"**

### 3. Configure o Repositório
- **Repository name:** `Calculadora-Torrente`
- **Description:** `Calculadora interativa para taxas de juros e inflação do Brasil`
- **Visibilidade:** Selecione **Public** (público)
- **NÃO** marque as opções:
  - ❌ Add a README file
  - ❌ Add .gitignore
  - ❌ Choose a license
- Clique em **"Create repository"**

### 4. Comandos para Upload (Execute no Terminal)

Após criar o repositório, o GitHub mostrará uma página com comandos. Use estes comandos no terminal:

```bash
# Navegue até a pasta do projeto
cd /home/ubuntu/calculadora-premium

# Adicione o repositório remoto
git remote add origin https://github.com/FinancasComTorrente/Calculadora-Torrente.git

# Renomeie a branch para main (padrão atual do GitHub)
git branch -M main

# Faça o push do código
git push -u origin main
```

### 5. Autenticação
Quando solicitado, use suas credenciais do GitHub:
- **Username:** FinancasComTorrente
- **Password:** Use um Personal Access Token (não a senha da conta)

#### Como criar um Personal Access Token:
1. Vá em GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Clique em "Generate new token (classic)"
3. Selecione as permissões: `repo` (acesso completo aos repositórios)
4. Copie o token gerado e use como senha

### 6. Verificação
Após o upload, verifique se:
- ✅ Todos os arquivos estão no repositório
- ✅ O README.md está sendo exibido na página principal
- ✅ O link do site está funcionando: https://ipcjvrfy.manus.space

## Arquivos Incluídos no Repositório

- ✅ **README.md** - Documentação completa do projeto
- ✅ **package.json** - Configurações e dependências
- ✅ **.gitignore** - Arquivos a serem ignorados pelo Git
- ✅ **src/** - Código fonte da aplicação
- ✅ **public/** - Arquivos públicos
- ✅ **Todos os componentes UI** - Interface completa

## Próximos Passos (Opcional)

1. **Configurar GitHub Pages** (se desejar hospedar pelo GitHub)
2. **Adicionar badges** no README (build status, license, etc.)
3. **Configurar Actions** para deploy automático
4. **Adicionar issues templates** para contribuições

O repositório está pronto para upload! 🚀

