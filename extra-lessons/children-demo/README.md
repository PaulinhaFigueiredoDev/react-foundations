# Children Demo

Este projeto foi usado para estudar composição de componentes React e a prop especial `children`.

## Como executar

Na pasta `extra-lessons/children-demo`, execute:

```bash
npm run dev
```

Depois abra o endereço mostrado pelo Vite, normalmente:

```text
http://localhost:5173
```

Para parar o servidor:

```text
Ctrl + C
```

## Componentes estudados

### `Card`

O componente `Card` funciona como uma caixa reutilizável:

```jsx
function Card({ children }) {
  return (
    <section>
      <strong>header</strong>
      {children}
      <strong>footer</strong>
    </section>
  );
}
```

`children` é uma prop especial do React. Ela representa tudo que é colocado
entre a abertura e o fechamento de um componente:

```jsx
<Card>
  <h1>Perfil da cientista</h1>
  <p>Pesquisadora japonesa</p>
</Card>
```

O conteúdo acima é recebido pelo `Card` através de `children` e renderizado
no local onde aparece `{children}`.

## Composição de componentes

Um componente pode receber outro componente como conteúdo:

```jsx
<Card>
  <Avatar />
  <h1>Perfil da cientista</h1>
</Card>
```

Nesse exemplo, `Card` não precisa conhecer os detalhes de `Avatar`. Ele apenas
renderiza o conteúdo recebido. Isso é chamado de composição.

O mesmo `Card` pode receber conteúdos diferentes:

```jsx
<Card>
  <h1>Perfil da cientista</h1>
</Card>

<Card>
  <h2>Outra informação</h2>
  <p>Outro conteúdo.</p>
</Card>
```

## Componente `Avatar`

O `Avatar` recebe dados através de props:

```jsx
function Avatar({ person, size }) {
  return (
    <img
      src={getImageUrl(person)}
      alt={person.name}
      width={size}
      height={size}
    />
  );
}
```

Uso:

```jsx
<Avatar
  size={100}
  person={{
    name: 'Katsuko Saruhashi',
    imageId: 'YfeOqp2',
  }}
/>
```

As props permitem que o mesmo componente mostre pessoas diferentes sem
duplicar a estrutura do elemento `img`.

## Função utilitária

O arquivo `utils.js` contém uma função responsável por montar a URL da imagem:

```js
export function getImageUrl(person, size = 's') {
  return (
    'https://react.dev/images/docs/scientists/' +
    person.imageId +
    size +
    '.jpg'
  );
}
```

O valor `size = 's'` é um parâmetro padrão. Se o tamanho não for informado,
a função usa `s` automaticamente.

## Módulos

`export` disponibiliza uma função ou componente para outros arquivos:

```js
export function getImageUrl() {}
```

`import` permite utilizar essa função ou componente:

```js
import { getImageUrl } from './utils.js';
```

O `Avatar.jsx` usa `utils.js`, enquanto o `App.jsx` usa `Avatar.jsx`.

## Estrutura

```text
extra-lessons/children-demo/
├── src/
│   ├── App.jsx
│   ├── Avatar.jsx
│   └── utils.js
├── index.html
├── package.json
└── README.md
```

## O que foi praticado

- criação de um projeto React com Vite;
- execução de um servidor de desenvolvimento;
- componentes funcionais;
- props;
- a prop especial `children`;
- conteúdo aninhado em JSX;
- composição e reutilização de componentes;
- desestruturação de props;
- `import` e `export`;
- parâmetros padrão em funções;
- uso de uma função utilitária para montar URLs;
- uso de imagens dentro de um componente `Avatar`.

## Perguntas de revisão

1. O que representa `children` em um componente React?
2. Onde o conteúdo recebido pelo `Card` é renderizado?
3. Por que o mesmo `Card` pode receber conteúdos diferentes?
4. Qual é a função das props `person` e `size` no `Avatar`?
5. Qual é a diferença entre `import` e `export`?

## Documentação acompanhada

- [React — Passing Props to a Component](https://react.dev/learn/passing-props-to-a-component)
- [Next.js — React Foundations](https://nextjs.org/learn/react-foundations)
