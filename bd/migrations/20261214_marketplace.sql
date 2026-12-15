-- Execute once against an existing ReciclaTech database. Back up first.
ALTER TABLE users
  ADD COLUMN is_active TINYINT(1) NOT NULL DEFAULT 1;

ALTER TABLE devices
  ADD COLUMN category VARCHAR(100) NOT NULL DEFAULT 'Outros',
  ADD COLUMN location_city VARCHAR(150) DEFAULT NULL,
  ADD COLUMN additional_info TEXT DEFAULT NULL,
  MODIFY COLUMN status ENUM('available','reserved','donated','inactive') NOT NULL DEFAULT 'available';

ALTER TABLE reservations
  ADD COLUMN user_id INT(11) DEFAULT NULL,
  MODIFY COLUMN adopter_name VARCHAR(150) DEFAULT NULL,
  MODIFY COLUMN adopter_email VARCHAR(150) DEFAULT NULL,
  MODIFY COLUMN status ENUM('pending','approved','rejected','completed','confirmed','cancelled') NOT NULL DEFAULT 'pending';

UPDATE reservations r
JOIN users u ON u.email = r.adopter_email
SET r.user_id = u.id
WHERE r.user_id IS NULL;

-- The user_id association replaces duplicated identifying fields on old rows.
UPDATE reservations SET adopter_name = NULL, adopter_email = NULL;

UPDATE reservations SET status = 'confirmed' WHERE status = 'approved';
UPDATE reservations SET status = 'cancelled' WHERE status = 'rejected';

-- Keep only the most recent active reservation if historical data contains duplicates.
UPDATE reservations older
JOIN reservations newer ON newer.device_id = older.device_id
  AND newer.id > older.id
  AND newer.status IN ('pending','confirmed')
SET older.status = 'cancelled'
WHERE older.status IN ('pending','confirmed');

ALTER TABLE reservations
  DROP FOREIGN KEY reservations_ibfk_1;

ALTER TABLE reservations
  ADD KEY reservations_user_id_idx (user_id),
  ADD COLUMN active_device_id INT(11)
    GENERATED ALWAYS AS (CASE WHEN status IN ('pending','confirmed') THEN device_id ELSE NULL END) STORED,
  ADD UNIQUE KEY uq_reservations_active_device (active_device_id),
  MODIFY COLUMN status ENUM('pending','confirmed','cancelled','completed') NOT NULL DEFAULT 'pending';

ALTER TABLE reservations
  ADD CONSTRAINT reservations_user_fk FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  ADD CONSTRAINT reservations_ibfk_1 FOREIGN KEY (device_id) REFERENCES devices(id);
