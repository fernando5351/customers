import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import * as Joi from 'joi';
import { validationMessage } from './validation-messages';

test('explica varios errores con etiquetas en español y conserva límites e índices', () => {
  const schema = Joi.object({ email: Joi.string().email(), quantity: Joi.number().min(1),
    taxRoles: Joi.array().items(Joi.object({ taxRoleId: Joi.string().uuid() })) });
  const result = schema.validate({ email: 'incorrecto', quantity: 0, taxRoles: [{ taxRoleId: 'incorrecto' }] }, { abortEarly: false });
  assert.deepEqual(result.error?.details.map(validationMessage), [
    'Correo electrónico: ingresa un correo electrónico válido.',
    'Cantidad: debe ser mayor o igual que 1.',
    'Roles fiscales › #1 › Rol fiscal: el identificador no es válido.',
  ]);
});

test('las reglas desconocidas también devuelven un aviso en español', () => {
  const result = Joi.object({ name: Joi.string().alphanum() }).validate({ name: '***' });
  assert.equal(validationMessage(result.error!.details[0]), 'Nombre: revisa el valor de este campo.');
});
