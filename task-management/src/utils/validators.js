export function isValidPmcEmail(email) {
  if (!email) return false;
  const re = /^[^\s@]+@[^\s@]+$/;
  if (!re.test(email)) return false;
  const domain = email.split('@')[1];
  return domain.toLowerCase() === 'pmccommerce.com';
}
