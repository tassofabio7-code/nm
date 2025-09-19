const form = document.getElementById('contact-form');
const SCRIPT_URL = 'https://api.sheetmonkey.io/form/vUN4gEXCHmtobwpgtPp8d9';

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = {
    nome: form.nome.value,
    cidade: form.cidade.value,
    email: form.email.value,
    telefone: form.telefone.value,
    plano: form.plano.value
  };

  try {
    const response = await fetch(SCRIPT_URL, {
      method: 'POST',
      body: JSON.stringify(data),
      headers: { 'Content-Type': 'application/json' }
    });

    if (response.ok) {
      alert('Formulário enviado com sucesso!');
      form.reset();
    } else {
      alert('Erro ao enviar formulário.');
    }

  } catch(err) {
    console.error(err);
    alert('Erro ao enviar. Tente novamente mais tarde.');
  }
});
