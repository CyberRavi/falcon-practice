const DEFAULT_TITLES = ['HBL', 'HS', 'KAUL', 'EP45', 'EP57', 'EV55', 'KE59', 'RY51', 'ST58'];

export function seedIfEmpty(db) {
  const settingsCount = db.exec('SELECT COUNT(*) FROM settings')[0].values[0][0];
  if (settingsCount === 0) {
    db.run('INSERT INTO settings (id) VALUES (1)');
  }

  const vendorCount = db.exec('SELECT COUNT(*) FROM vendor_profile')[0].values[0][0];
  if (vendorCount === 0) {
    db.run(
      `INSERT INTO vendor_profile (id, name, business_id, address, iban, bic, email, vat_id)
       VALUES (1, '', '', '', '', '', '', '')`
    );
  }

  const titlesCount = db.exec('SELECT COUNT(*) FROM titles')[0].values[0][0];
  if (titlesCount === 0) {
    const stmt = db.prepare('INSERT INTO titles (code, is_newspaper) VALUES (?, 1)');
    for (const code of DEFAULT_TITLES) {
      stmt.run([code]);
    }
    stmt.free();
  }
}
