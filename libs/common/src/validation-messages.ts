import type { ValidationErrorItem } from 'joi';

const fieldNames: Record<string, string> = {
  id: 'Identificador', name: 'Nombre', description: 'Descripción', email: 'Correo electrónico',
  password: 'Contraseña', currentPassword: 'Contraseña actual', newPassword: 'Nueva contraseña',
  companyId: 'Empresa', companyIds: 'Empresas', tenantId: 'Organización', roleId: 'Rol', roleIds: 'Roles',
  customerId: 'Cliente', documentTypeId: 'Tipo de documento', documentNumber: 'Número de documento',
  nit: 'NIT', nrc: 'NRC', phone: 'Teléfono', address: 'Dirección', addressComplement: 'Complemento de dirección',
  countryId: 'País', departmentId: 'Departamento', municipalityId: 'Municipio', districtId: 'Distrito',
  economicActivityId: 'Actividad económica', legalName: 'Nombre o razón social', tradeName: 'Nombre comercial',
  nature: 'Naturaleza del cliente', personType: 'Tipo de persona', publicEntityType: 'Tipo de entidad pública',
  taxProfile: 'Perfil fiscal', vatStatus: 'Condición de IVA', taxpayerCategory: 'Categoría de contribuyente',
  identifications: 'Documentos de identidad', type: 'Tipo', value: 'Valor', normalizedValue: 'Valor normalizado',
  isPrimary: 'Documento principal', taxRoles: 'Roles fiscales', taxRoleId: 'Rol fiscal', notes: 'Notas',
  validFrom: 'Vigente desde', validTo: 'Vigente hasta', isActive: 'Estado activo', includeInactive: 'Incluir inactivos',
  page: 'Página', limit: 'Resultados por página', search: 'Búsqueda', sortOrder: 'Orden',
  moduleId: 'Módulo', actionId: 'Acción', actionIds: 'Acciones', permissions: 'Permisos',
  productId: 'Producto', productType: 'Tipo de producto', categoryId: 'Categoría', categoryIds: 'Categorías',
  parentId: 'Categoría principal', brandId: 'Marca', sizeId: 'Talla', colorId: 'Color',
  skuId: 'Variante del producto', sku: 'SKU', externalSku: 'SKU externo', barcode: 'Código de barras',
  code: 'Código', status: 'Estado', unit: 'Unidad', unitPrice: 'Precio unitario', price: 'Precio', cost: 'Costo',
  quantity: 'Cantidad', stock: 'Existencias', minStock: 'Existencias mínimas', maxStock: 'Existencias máximas',
  locationId: 'Ubicación', sourceLocationId: 'Ubicación de origen', targetLocationId: 'Ubicación de destino',
  reservationId: 'Reserva', movementId: 'Movimiento', reason: 'Motivo', reference: 'Referencia',
  image: 'Imagen', images: 'Imágenes', imageFiles: 'Archivos de imagen', url: 'Dirección web',
  bufferBase64: 'Contenido del archivo', mimetype: 'Tipo de archivo', originalname: 'Nombre del archivo',
  environmentId: 'Ambiente', dteEmailEnabled: 'Correo del DTE', sendEmail: 'Enviar por correo',
};

/** Keep paths in the API; use readable labels only in the message shown to the user. */
export function validationMessage(detail: ValidationErrorItem): string {
  const label = detail.path.map((part) => typeof part === 'number'
    ? `#${part + 1}` : fieldNames[part] ?? part).join(' › ') || 'Datos enviados';
  const context = detail.context ?? {};
  const limit = context.limit;
  let reason: string;
  switch (detail.type) {
    case 'any.required': case 'string.empty': reason = 'completa este campo'; break;
    case 'any.only': reason = `selecciona un valor permitido (${(context.valids ?? []).join(', ')})`; break;
    case 'any.invalid':
      // These messages belong to cross-field rules, not to Joi defaults.
      if (detail.message === 'Las ubicaciones de origen y destino deben ser distintas.') return detail.message;
      reason = 'el valor no es válido'; break;
    case 'string.email': reason = 'ingresa un correo electrónico válido'; break;
    case 'string.guid': reason = 'el identificador no es válido'; break;
    case 'string.uri': reason = 'ingresa una dirección web válida'; break;
    case 'string.isoDate': case 'date.base': case 'date.format': reason = 'ingresa una fecha válida'; break;
    case 'string.min': reason = `debe tener al menos ${limit} caracteres`; break;
    case 'string.max': reason = `no debe superar los ${limit} caracteres`; break;
    case 'string.length': reason = `debe tener ${limit} caracteres`; break;
    case 'string.base': reason = 'ingresa un texto válido'; break;
    case 'string.pattern.base': reason = 'el formato no es válido'; break;
    case 'number.base': reason = 'ingresa un número válido'; break;
    case 'number.integer': reason = 'ingresa un número entero'; break;
    case 'number.min': reason = `debe ser mayor o igual que ${limit}`; break;
    case 'number.max': reason = `debe ser menor o igual que ${limit}`; break;
    case 'number.greater': reason = `debe ser mayor que ${limit}`; break;
    case 'number.less': reason = `debe ser menor que ${limit}`; break;
    case 'number.positive': reason = 'debe ser mayor que cero'; break;
    case 'number.precision': reason = `debe tener como máximo ${limit} decimales`; break;
    case 'boolean.base': reason = 'selecciona si deseas activar o desactivar esta opción'; break;
    case 'array.base': reason = 'debe ser una lista'; break;
    case 'array.min': reason = `agrega al menos ${limit} elementos`; break;
    case 'array.max': reason = `no debe superar los ${limit} elementos`; break;
    case 'array.unique': reason = 'no se permiten elementos duplicados'; break;
    case 'object.base': reason = 'revisa los datos de este campo'; break;
    case 'object.unknown': reason = 'este campo no está permitido'; break;
    case 'object.min': reason = `completa al menos ${limit} campos`; break;
    default: reason = 'revisa el valor de este campo';
  }
  return `${label}: ${reason}.`;
}
