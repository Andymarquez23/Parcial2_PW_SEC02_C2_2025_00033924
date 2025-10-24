const express = require('express');
const fs = require('fs');
const app = express();
const PORT = 3130;

app.use(express.json());

let cuentas = JSON.parse(fs.readFileSync('cuentas.json', 'utf8'));

// para verificar si el servidor funciona
app.get('/', (req, res) => {
  res.send('Servidor funcionando');
});


app.get('/cuentas', (req, res) => {
  const { queryParam } = req.query;

  if (queryParam) {
    const valor = queryParam.toLowerCase();

    const resultados = cuentas.filter(
      (c) =>
        c.id.toString() === valor ||
        c.name.toLowerCase().includes(valor) ||
        c.gender.toLowerCase() === valor
    );

    if (resultados.length === 1) {
      return res.json({ finded: true, account: resultados[0] });
    } else if (resultados.length > 1) {
      return res.json({ finded: true, data: resultados });
    } else {
      return res.json({ finded: false, data: [] });
    }
  }

  res.json({
    count: cuentas.length,
    data: cuentas,
  });
});

app.get('/cuentas/:id', (req, res) => {
  const { id } = req.params;
  const cuenta = cuentas.find((c) => c.id === parseInt(id));

  if (cuenta) {
    res.json({ finded: true, account: cuenta });
  } else {
    res.json({ finded: false });
  }
});

app.get("/cuentasBalance", (req, res) => {
  const cuentasActivas = cuentas.filter(c => c.isActive === true);

  if (cuentasActivas.length > 0) {
    const totalBalance = cuentasActivas.reduce((sum, c) => sum + c.balance, 0);
    res.json({
      status: true,
      accountBalance: totalBalance.toFixed(2)
    });
  } else {
    res.json({
      status: false,
      accountBalance: 0
    });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
