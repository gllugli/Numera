# Numera

Calculadora web responsiva para cálculos matemáticos e estatísticos.

## Stack

- React
- TypeScript
- Vite
- Tailwind CSS

## Funcionalidades do MVP

- Calculadora comum com soma, subtração, multiplicação, divisão, porcentagem, decimal, limpeza, apagar último caractere e tratamento de erros.
- Calculadora estatística com quantidade, soma, média, mínimo, máximo, desvio padrão populacional, desvio padrão amostral e coeficiente de variação.
- Entrada estatística com números separados por vírgula, ponto e vírgula, espaço ou quebra de linha.
- Interface responsiva, mobile-first e sem backend.

## Como rodar

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Observações

- Os cálculos são executados no frontend.
- A calculadora comum usa uma biblioteca de parsing matemático em vez de `eval()`.
- Gráficos não fazem parte desta primeira versão.
