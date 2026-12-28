-- One line for each symbol for each day. Nothing else is saved.
CREATE TABLE IF NOT EXISTS adds (
  day TEXT NOT NULL,
  symbol TEXT NOT NULL,
  total INTEGER NOT NULL,
  PRIMARY KEY (day, symbol)
) WITHOUT ROWID;

-- One line for each day, in Toronto time: how many visits there were.
CREATE TABLE IF NOT EXISTS visits (
  day TEXT NOT NULL PRIMARY KEY,
  total INTEGER NOT NULL
) WITHOUT ROWID;
