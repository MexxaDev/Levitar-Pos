export function required(value) {
  return !isEmpty(value) ? null : 'Este campo es requerido';
}

export function minLength(value, min) {
  return String(value || '').length >= min ? null : `Mínimo ${min} caracteres`;
}

export function maxLength(value, max) {
  return String(value || '').length <= max ? null : `Máximo ${max} caracteres`;
}

export function isNumber(value) {
  return !isNaN(Number(value)) ? null : 'Debe ser un número válido';
}

export function isPositive(value) {
  return Number(value) > 0 ? null : 'Debe ser mayor a 0';
}

export function isInteger(value) {
  return Number.isInteger(Number(value)) ? null : 'Debe ser un número entero';
}

export function isPhone(value) {
  if (!value) return null;
  return /^[\d\s\-+()]{7,}$/.test(value) ? null : 'Teléfono inválido';
}

export function validateForm(data, rules) {
  const errors = {};
  for (const [field, fieldRules] of Object.entries(rules)) {
    for (const rule of fieldRules) {
      const error = rule(data[field]);
      if (error) {
        errors[field] = error;
        break;
      }
    }
  }
  return errors;
}
