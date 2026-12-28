-- One line for each symbol for each day. Nothing else is saved.
CREATE TABLE IF NOT EXISTS adds (
  day TEXT NOT NULL,
  symbol TEXT NOT NULL,
  total INTEGER NOT NULL,
  PRIMARY KEY (day, symbol)
) WITHOUT ROWID;

-- One line for each day, in Toronto time: how many visits there were, how many of them were on
-- each kind of device, and how many devices were here for the first time ("new").
CREATE TABLE IF NOT EXISTS visits (
  day TEXT NOT NULL PRIMARY KEY,
  total INTEGER NOT NULL,
  phone INTEGER NOT NULL DEFAULT 0,
  tablet INTEGER NOT NULL DEFAULT 0,
  computer INTEGER NOT NULL DEFAULT 0,
  new_phone INTEGER NOT NULL DEFAULT 0,
  new_tablet INTEGER NOT NULL DEFAULT 0,
  new_computer INTEGER NOT NULL DEFAULT 0
) WITHOUT ROWID;
