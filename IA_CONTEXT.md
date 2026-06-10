# PROJECT_CONTEXT.md

## 1. Visão geral do projeto

Este projeto é uma aplicação web responsiva para cálculos matemáticos e estatísticos.

O sistema tem como objetivo permitir que o usuário realize cálculos de forma rápida, simples e intuitiva, sem necessidade de fazer contas manualmente.

Nesta primeira versão, o projeto será somente web. Não haverá aplicativo Android/iOS e não haverá backend.

A aplicação deve funcionar bem em diferentes dispositivos:

* celular;
* tablet;
* notebook;
* desktop.

A interface deve ser moderna, limpa, responsiva e fácil de usar.

---

## 2. Stack do projeto

A stack definida para o projeto é:

* React
* TypeScript
* Vite
* Tailwind CSS

Os cálculos devem ser feitos diretamente no frontend.

Não utilizar backend nesta primeira versão.

O projeto deve estar preparado para deploy em plataformas como:

* Vercel;
* Netlify.

---

## 3. Módulos principais

A aplicação terá inicialmente dois módulos principais:

1. Calculadora comum.
2. Calculadora estatística.

A funcionalidade de gráficos pode ser adicionada futuramente, mas não faz parte obrigatória do MVP.

---

## 4. Calculadora comum

A calculadora comum deve permitir:

* soma;
* subtração;
* multiplicação;
* divisão;
* porcentagem;
* uso de ponto decimal;
* apagar último caractere;
* limpar tudo;
* exibir a expressão digitada;
* exibir o resultado;
* tratar expressões inválidas.

A interface deve se aproximar de uma calculadora tradicional, com botões grandes e confortáveis para toque em telas menores.

Não usar `eval()` diretamente para interpretar expressões matemáticas.

Caso seja necessário interpretar expressões, usar uma solução segura ou uma biblioteca adequada para parsing matemático.

---

## 5. Calculadora estatística

A calculadora estatística deve permitir que o usuário informe uma sequência de valores numéricos.

O campo de entrada deve aceitar números separados por:

* vírgula;
* ponto e vírgula;
* espaço;
* quebra de linha.

Exemplos de entradas válidas:

```txt
10, 12, 15, 18, 20
```

```txt
10; 12; 15; 18; 20
```

```txt
10 12 15 18 20
```

```txt
10
12
15
18
20
```

A aplicação deve calcular:

* quantidade de valores;
* soma;
* média;
* valor mínimo;
* valor máximo;
* desvio padrão populacional;
* desvio padrão amostral;
* coeficiente de variação.

---

## 6. Fórmulas estatísticas

### Média

A média é calculada pela soma dos valores dividida pela quantidade de valores.

### Desvio padrão populacional

O desvio padrão populacional deve ser calculado pela raiz quadrada da soma dos quadrados das diferenças em relação à média, dividida por `n`.

### Desvio padrão amostral

O desvio padrão amostral deve ser calculado pela raiz quadrada da soma dos quadrados das diferenças em relação à média, dividida por `n - 1`.

### Coeficiente de variação

O coeficiente de variação deve ser calculado pela fórmula:

```txt
CV = (desvio padrão / média) × 100
```

O sistema deve permitir definir se o coeficiente de variação será calculado com base no:

* desvio padrão populacional;
* desvio padrão amostral.

---

## 7. Tratamento de erros

A aplicação deve validar as entradas do usuário e exibir mensagens claras.

Erros que devem ser tratados:

* nenhum valor informado;
* texto misturado com números;
* símbolos inválidos;
* tentativa de calcular desvio padrão amostral com apenas um valor;
* divisão por zero;
* média igual a zero no cálculo do coeficiente de variação;
* expressão inválida na calculadora comum.

Exemplos de mensagens:

```txt
Informe pelo menos um valor numérico.
```

```txt
Foram encontrados valores inválidos. Verifique os dados digitados.
```

```txt
Para calcular o desvio padrão amostral, informe pelo menos dois valores.
```

```txt
Não é possível calcular o coeficiente de variação quando a média é zero.
```

```txt
Expressão inválida. Verifique o cálculo digitado.
```

---

## 8. UI/UX

A interface deve seguir os seguintes princípios:

* visual limpo;
* navegação simples;
* poucos cliques;
* boa hierarquia visual;
* botões grandes;
* textos legíveis;
* resultados bem destacados;
* mensagens de erro visíveis;
* uso de cards para organizar informações;
* boa experiência em telas pequenas e grandes.

A navegação principal deve ter duas áreas:

* Calculadora;
* Estatística.

A área de gráficos deve ser considerada apenas como expansão futura.

---

## 9. Responsividade

O projeto deve ser mobile-first.

### Celular

No celular, a aplicação deve ter:

* layout em coluna;
* botões grandes;
* cards ocupando quase toda a largura da tela;
* navegação simples;
* conteúdo bem espaçado;
* sem excesso de informações na mesma tela.

### Tablet

No tablet, a aplicação deve:

* aproveitar melhor a largura disponível;
* organizar resultados em grid quando fizer sentido;
* manter boa distância entre os elementos.

### Desktop

No desktop, a aplicação deve:

* ter largura máxima de conteúdo;
* evitar que os elementos fiquem espalhados demais;
* centralizar a área principal;
* permitir organização lado a lado quando fizer sentido.

---

## 10. Acessibilidade

A aplicação deve considerar:

* bom contraste entre texto e fundo;
* labels nos campos de formulário;
* botões com textos claros;
* foco visível ao navegar por teclado;
* mensagens de erro claras;
* tamanho de fonte confortável;
* áreas clicáveis adequadas para toque;
* navegação simples.

---

## 11. Estrutura sugerida de pastas

A estrutura do projeto deve seguir este modelo ou algo semelhante:

```txt
calculadora-web/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   ├── calculator/
│   │   ├── statistics/
│   │   └── ui/
│   ├── pages/
│   │   ├── CalculatorPage.tsx
│   │   └── StatisticsPage.tsx
│   ├── utils/
│   │   ├── calculator.ts
│   │   └── statistics.ts
│   ├── types/
│   │   └── statistics.ts
│   ├── App.tsx
│   └── main.tsx
├── public/
├── package.json
├── README.md
└── PROJECT_CONTEXT.md
```

---

## 12. Componentes sugeridos

Criar componentes reutilizáveis sempre que fizer sentido.

Componentes esperados:

* AppLayout
* Header
* NavigationTabs
* Calculator
* CalculatorButton
* CalculatorDisplay
* StatisticsForm
* StatisticsResults
* ResultCard
* ErrorMessage
* Button
* TextArea
* Select

Evitar componentes muito grandes.

Separar regra de negócio da interface visual.

---

## 13. Funções utilitárias

Criar funções separadas para os cálculos e validações.

No arquivo `statistics.ts`, criar funções para:

* converter texto em lista de números;
* validar entrada;
* calcular soma;
* calcular média;
* calcular mínimo;
* calcular máximo;
* calcular desvio padrão populacional;
* calcular desvio padrão amostral;
* calcular coeficiente de variação.

No arquivo `calculator.ts`, criar funções para:

* validar expressão matemática;
* calcular resultado da expressão;
* tratar divisão por zero;
* formatar resultado.

As funções devem ser puras sempre que possível.

Não misturar cálculo estatístico diretamente dentro dos componentes React.

---

## 14. Tipagem TypeScript

Criar interfaces e types para organizar os dados.

Exemplo:

```ts
export type StandardDeviationType = "population" | "sample";

export interface StatisticsResult {
  count: number;
  sum: number;
  mean: number;
  min: number;
  max: number;
  populationStandardDeviation: number;
  sampleStandardDeviation: number | null;
  coefficientOfVariation: number | null;
}
```

Também criar tipos para:

* mensagens de erro;
* estado da calculadora;
* tipo de desvio padrão selecionado.

---

## 15. Formatação dos resultados

Os resultados devem ser exibidos com casas decimais controladas.

Sugestão inicial:

* média: 2 casas decimais;
* desvio padrão: 2 casas decimais;
* coeficiente de variação: 2 casas decimais e símbolo de porcentagem;
* soma: até 2 casas decimais;
* mínimo: até 2 casas decimais;
* máximo: até 2 casas decimais.

Criar uma função utilitária para formatar números.

---

## 16. Gráficos

A funcionalidade de gráficos ainda não faz parte obrigatória do MVP.

Ela pode ser adicionada futuramente.

Caso seja implementada em uma próxima versão, considerar o uso de:

* Recharts;
* gráfico de barras;
* gráfico de linha;
* histograma;
* gráfico de dispersão.

Não implementar gráficos nesta primeira versão, a menos que seja solicitado explicitamente.

---

## 17. Critérios de aceite

O sistema será considerado pronto quando:

* rodar localmente sem erros;
* tiver interface responsiva;
* funcionar bem em celular, tablet, notebook e desktop;
* realizar cálculos básicos corretamente;
* calcular média corretamente;
* calcular desvio padrão populacional corretamente;
* calcular desvio padrão amostral corretamente;
* calcular coeficiente de variação corretamente;
* tratar entradas inválidas;
* exibir mensagens de erro claras;
* separar regras de cálculo da interface;
* usar React com TypeScript;
* usar Tailwind CSS;
* não depender de backend;
* estar organizado para deploy web.

---

## 18. Comandos esperados

O projeto deve rodar com comandos semelhantes a:

```bash
npm install
npm run dev
npm run build
npm run preview
```

---

## 19. Boas práticas

Seguir estas boas práticas:

* código limpo;
* nomes claros para variáveis e funções;
* componentes pequenos;
* funções utilitárias separadas;
* evitar repetição de código;
* evitar lógica complexa dentro do JSX;
* usar TypeScript corretamente;
* tratar erros de forma amigável;
* manter consistência visual;
* priorizar responsividade;
* documentar decisões importantes no README.

---

## 20. Instrução para IAs que forem trabalhar neste projeto

Antes de gerar ou alterar qualquer código, leia este arquivo completamente.

Ao fazer alterações:

1. Respeite a stack definida.
2. Não adicione backend sem solicitação.
3. Não implemente gráficos sem solicitação.
4. Mantenha a aplicação responsiva.
5. Preserve a separação entre interface e regras de cálculo.
6. Garanta tratamento de erros.
7. Atualize o README quando necessário.
8. Explique brevemente as alterações realizadas.
