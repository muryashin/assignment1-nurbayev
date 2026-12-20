function validate(body, partial = false) {
  const errors = [];
  const fields = {};

  // Only name and email are required on POST and PUT.
  for (const key of ['name', 'email', 'phone', 'group']) {
    const value = body[key];
    if (value === undefined) {
      if (!partial && (key === 'name' || key === 'email')) {
        errors.push(key + ' is required');
      }
      continue;
    }

    if (typeof value !== 'string') {
      errors.push(key + ' must be a string');
    } else if (key === 'name' && value.trim() === '') {
      errors.push('name is required');
    } else if (key === 'email' && !value.includes('@')) {
      errors.push('email must contain @');
    } else if (key === 'group' && !['family', 'friends', 'work'].includes(value)) {
      errors.push('group must be one of: family, friends, work');
    } else {
      fields[key] = value;
    }
  }
  return { fields, errors };
}

module.exports = validate;
