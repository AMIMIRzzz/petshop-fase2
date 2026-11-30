# Sistema Web - PetShop Amigo Fiel (Fase 1)

Este repositório contém o código-fonte da Fase 1 do projeto da disciplina de Desenvolvimento Web, estruturado exclusivamente com HTML5 semântico (sem CSS, Bootstrap ou JavaScript).

## Funcionalidades da Página Web

1. **Cabeçalho (`<header>`):**
   - Apresenta a identidade visual textual do PetShop Amigo Fiel e um menu de navegação interna com links âncora para facilitar o acesso direto às categorias de produtos, tabela de serviços e informações de contato.

2. **Catálogo de Produtos (`<section id="produtos">`):**
   - Dividido em três categorias principais (**Rações e Alimentação**, **Brinquedos e Acessórios**, e **Higiene e Conforto**).
   - Cada categoria exibe dois produtos distintos contendo imagem ilustrativa (`<img>`), descrição detalhada e valor comercial.

3. **Tabela de Serviços (`<section id="servicos">`):**
   - Apresenta os serviços oferecidos pelo estabelecimento (Banho, Tosa Higiênica, Tosa Completa e Consulta Veterinária), informando a descrição de cada procedimento, o valor cobrado e a disponibilidade do serviço de **tele-busca**.

4. **Rodapé (`<footer>`):**
   - Exibe os dados institucionais, endereço físico, canais de atendimento, horário de funcionamento, links de navegação rápida e direitos autorais.

5. Separação de Responsabilidades: O código monolítico HTML da Fase 1 foi refatorado e modularizado em arquivos específicos (index.html, css/style.css e js/script.js), facilitando a manutenção e leitura.

6. Responsividade e Layout (Bootstrap 5): Substituição de tabelas brutas e quebras de linha manuais por grids responsivos do Bootstrap, barra de navegação colapsável para dispositivos móveis e um componente de carrossel automático (carousel) para destaque visual.

7. Substituição de Imagens Externas: As imagens provisórias de placeholder foram substituídas por fotografias reais com proporções padronizadas via CSS (object-fit: cover), evitando distorções visuais.

8. Acessibilidade para Deficientes Visuais: Inclusão de descrições detalhadas em todos os atributos alt das imagens (audiodescrição), adição de link de salto rápido ("Pular para o conteúdo principal"), atributos ARIA (aria-label, aria-live, role="status") para leitores de tela e indicadores visuais de foco de alto contraste para navegação por teclado.

9.Validação e Prevenção de Erros no Formulário: Implementação de bloqueio de datas retroativas no calendário via JavaScript, campos obrigatórios (required), tipagem semântica (email, tel, number, date, time) e cálculo automático de valores em tempo real antes da confirmação.
## Autor
- **Jhon Jared Gonzalez Sarmiento**