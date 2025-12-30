import NameForm from "./components/NameForm";

export default function Home() {
  return (
    <main className="page">
      <div className="card">
        <h1 className="title typing">
  <span>Formulario con Server Actions</span>
</h1>
        <NameForm />
      </div>
    </main>
  );
}
