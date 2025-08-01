
  document.getElementById("contactForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const nombre = e.target.nombre.value.trim();
    const email = e.target.email.value.trim();
    const mensaje = e.target.mensaje.value.trim();

    const data = { nombre, email, mensaje };

    const respuesta = await fetch("https://s7ejrik5pg.execute-api.us-east-2.amazonaws.com/contacto", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    if (respuesta.ok) {
      alert("Mensaje enviado con éxito");
      e.target.reset();
    } else {
      alert("Ocurrió un error al enviar el formulario");
    }
  });
  

