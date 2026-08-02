import Avatar from './Avatar.jsx';

function Card({ children }) {
  return (
    <section className="card">
      <strong>header</strong>
      {children}
      <strong>footer</strong>
    </section>
  );
}

export default function App() {
  return (
    <main>
      <Card>
        <Avatar
            size={100}
            person={{
              name: 'Katsuko Saruhashi',
              imageId: 'YfeOqp2',
            }}
          />
        <h1>Perfil da cientista</h1>
        <p>Pesquisadora japonesa</p>

      </Card>

      <Card>
        <Avatar
          size={80}
          person={{
            name: 'Aklilu Lemma',
            imageId: 'OKS67lh',
          }}
        />
        <h2>Outra informação</h2>
        <p>Este é outro conteúdo dentro do Card.</p>
      </Card>
    </main>
  );
}
