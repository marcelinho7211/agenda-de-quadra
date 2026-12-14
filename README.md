# Agenda de Quadra

Agenda local e gratuita para quem organiza horários de quadras e campos.
Veja as reservas de cada dia, marque partidas realizadas ou canceladas e
evite agendar dois grupos na mesma quadra no mesmo horário.

## Comece aqui

1. Extraia este ZIP mantendo os arquivos na mesma pasta.
2. Abra `index.html` no navegador. Não é preciso instalar dependências.
3. Crie uma reserva com nome, quadra, dia e horário. Exemplo fictício:
   **Turma da sexta**, **Quadra 1**, **18:00–19:00**.
4. Use **Baixar backup** periodicamente. Importar substitui os registros
   só depois de uma confirmação.

Os dados ficam no navegador. Não há conta, sincronização ou servidor de
reservas. Se seu navegador bloquear armazenamento para arquivos abertos
diretamente, sirva a pasta localmente: `python3 -m http.server 8000 --bind 127.0.0.1`.
Abra `http://127.0.0.1:8000`. O armazenamento dessa origem é separado
do arquivo aberto diretamente; use o backup para mover os dados.

## Limites atuais

- Duas quadras. Horários não atravessam a meia-noite.
- Não há cadastro de clientes, pagamento, gestão de pacotes ou compartilhamento.
- O backup não é criptografado. Não cadastre dados sensíveis nem compartilhe
  arquivos de backup em uma issue pública.

## Testes

Com Node.js 20 ou superior: `node --test core.test.cjs`.
Os testes cobrem conflito de horário, cancelamento, edição, virada do ano,
validação de reservas e importação de backup.

## Contribuição

Veja [CONTRIBUTING.md](CONTRIBUTING.md). O código é distribuído sob a
[licença MIT](LICENSE).
