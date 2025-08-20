const funcoes = require('./funcoes');

// ehPar
test('Verificar se o número é par', function () {
  expect(funcoes.ehPar(2)).toBe(true);
  expect(funcoes.ehPar(3)).toBe(false);
});

// temMaisDeCincoLetras
test('Verificar se a palavra tem mais de cinco letras', function () {
  expect(funcoes.temMaisDeCincoLetras('banana')).toBe(true);
  expect(funcoes.temMaisDeCincoLetras('uva')).toBe(false);
});

// verificarIdade
test('Verificar se é maior ou menor de idade', function () {
  expect(funcoes.verificarIdade(18)).toBe('maior de idade');
  expect(funcoes.verificarIdade(17)).toBe('menor de idade');
});

// somar
test('Somar dois números', function () {
  expect(funcoes.somar(2, 3)).toBe(5);
  expect(funcoes.somar(-1, 4)).toBe(3);
});

// nomeComecaComA
test('Verificar se o nome começa com a letra A', function () {
  expect(funcoes.nomeComecaComA('Ana')).toBe(true);
  expect(funcoes.nomeComecaComA('Bruno')).toBe(false);
});

// campoVazio
test('Verificar se o campo está vazio', function () {
  expect(funcoes.campoVazio('')).toBe(true);
  expect(funcoes.campoVazio('algum texto')).toBe(false);
});

// senhaValida
test('Verificar se a senha é válida (6 ou mais caracteres)', function () {
  expect(funcoes.senhaValida('123456')).toBe(true);
  expect(funcoes.senhaValida('abc')).toBe(false);
});

// tipoNumero
test('Verificar se o número é positivo, negativo ou zero', function () {
  expect(funcoes.tipoNumero(5)).toBe('positivo');
  expect(funcoes.tipoNumero(-3)).toBe('negativo');
  expect(funcoes.tipoNumero(0)).toBe('zero');
});

// multiplicar
test('Multiplicar dois números', function () {
  expect(funcoes.multiplicar(4, 5)).toBe(20);
  expect(funcoes.multiplicar(-2, 3)).toBe(-6);
});

// emailValido
test('Validar e-mail', function () {
  expect(funcoes.emailValido('teste@email.com')).toBe(true);
  expect(funcoes.emailValido('teste.com')).toBe(false);
});

// podeVotar
test('Verificar se a pessoa pode votar', function () {
  expect(funcoes.podeVotar(16)).toBe(true);
  expect(funcoes.podeVotar(15)).toBe(false);
});

// estaMaiusculo
test('Verificar se a palavra está toda em maiúsculas', function () {
  expect(funcoes.estaMaiusculo('GRITO')).toBe(true);
  expect(funcoes.estaMaiusculo('Grito')).toBe(false);
});

// passou
test('Verificar se a nota é suficiente para passar', function () {
  const aprovado = funcoes.passou(8);
  const reprovado = funcoes.passou(6);

  expect(aprovado).toBe(true);
  expect(aprovado).toBeTruthy();

  expect(reprovado).toBe(false);
  expect(reprovado).toBeFalsy();
});

// entreDezEVinte
test('Verificar se número está entre 10 e 20', function () {
  expect(funcoes.entreDezEVinte(10)).toBe(true);
  expect(funcoes.entreDezEVinte(20)).toBe(true);
  expect(funcoes.entreDezEVinte(9)).toBe(false);
});

// nomeNaLista
test('Verificar se o nome está na lista', function () {
  const nomes = ['João', 'Maria', 'Pedro'];
  const nomeNaLista = funcoes.nomeNaLista('Maria');
  const nomeForaDaLista = funcoes.nomeNaLista('Lucas');

  expect(nomes).toContain('Maria');
  expect(nomeNaLista).toBe(true);
  expect(nomeForaDaLista).toBe(false);
});
