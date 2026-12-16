# 🍔 Template Base — Cardápio Digital & Delivery

Pasta-molde limpa e pronta para ser clonada para novos clientes (hamburguerias, pizzarias, lanchonetes, açaí, bares etc.).

---

## 📋 Como clonar para criar um novo cardápio

1. **Duplique esta pasta `CARDAPIO`** e renomeie a cópia para o nome do cliente (ex.: `BurgerHouse`).
   - Como esta pasta não tem `.git`, `node_modules` nem `dist`, você pode simplesmente dar **Ctrl+C / Ctrl+V** pelo Windows Explorer!
2. Abra o terminal dentro da **nova pasta** clonada e rode:
   ```powershell
   git init
   npm install
   npm run dev
   ```
3. Personalize o cardápio editando principalmente um único arquivo:
   - **`public/data/products.json`**:
     - `config.storeSlug`: identificador único sem espaços (ex.: `"burger_house"`). Isola o cache local (`localStorage`) para não misturar dados entre projetos diferentes no `localhost`.
     - `config.storeName`, `storeTagline`, `description`, `address`, `pickupAddress`, `whatsapp`, `whatsappDisplay`, `deliveryFee`, `deliveryTime`, `pixKey`, `primaryColor`, `instagram`.
     - `categories`: categorias do cardápio com `id`, `name` e `icon`.
     - `products`: itens, preços, fotos (`/images/...`) e `addons` (adicionais).
   - *(Opcional)* Copie os mesmos dados para `defaultData` em `src/main.js` como fallback offline.
4. Coloque a **logo** e as **fotos dos produtos** dentro de `public/images/`.
5. *(Opcional — Painel Online com Supabase)*: crie um **novo projeto** no Supabase e execute `supabase_schema.sql` no SQL Editor dele.

---

## 🛠️ Comandos disponíveis

```bash
# Instalar dependências
npm install

# Rodar servidor local de desenvolvimento
npm run dev

# Gerar build de produção (pasta dist/)
npm run build

# Pré-visualizar build de produção
npm run preview
```
