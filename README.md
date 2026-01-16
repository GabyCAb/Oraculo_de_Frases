🔮 Oráculo de Frases
Aplicação web interativa que sorteia mensagens e palavras simbólicas a partir de um arquivo Excel, criando uma experiência mística e personalizada para o usuário.

Tecnologias: HTML, CSS, JavaScript, XLSX, GitHub Pages.

________________________________________
✨ Conceito
O Oráculo de Frases foi pensado como uma experiência digital de introspecção: ao clicar em Revelar, o usuário recebe uma mensagem única. Todo o conteúdo vem de um arquivo .xlsx, permitindo fácil edição e expansão do oráculo sem alterar o código.
________________________________________
🧠 Como funciona ?
1.	O JavaScript carrega um arquivo Excel (SorteFrases.xlsx) usando a biblioteca XLSX
2.	As frases e palavras são lidas e armazenadas em memória
3.	Ao clicar no botão Revelar:
o	Uma frase é sorteada aleatoriamente;
o	3 palavras diferentes são sorteadas;
4.	O conteúdo é exibido dinamicamente na interface
________________________________________
🛠️ Tecnologias utilizadas
•	HTML5 – estrutura da aplicação
•	CSS3 – layout, efeitos visuais e identidade estética
•	JavaScript (Vanilla) – lógica do oráculo e manipulação do DOM
•	XLSX.js – leitura e conversão de arquivos Excel
•	GitHub Pages – deploy da aplicação
________________________________________
📁 Estrutura do projeto
oraculo-sorte-do-dia/
│
├── index.html
├── style.css
├── script.js
├── SorteFrases.xlsx
└── img/
    └── estrelas.png
________________________________________
▶️ Como executar localmente
⚠️ O projeto precisa ser executado em um servidor local para que o Excel seja carregado corretamente.
Usando Python:
python -m http.server
Depois, abra no navegador:
http://localhost:8000
________________________________________
🌐 Versão online
👉 https://gabrielaabreu.github.io/oraculo-sorte/
________________________________________
🎨 Possíveis evoluções
•	Categorias simbólicas (luz, sombra, cura)
•	Limite de uma leitura por dia
•	Animações de revelação
•	Histórico de mensagens
•	Versão mobile aprimorada
________________________________________
👩‍💻 Autoria
Desenvolvido por Gabriela Abreu ✨
Projeto autoral com foco em criatividade, lógica e experiência do usuário.
