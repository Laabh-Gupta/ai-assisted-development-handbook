"""Apply each incoming inventory event once within one SQLite database.

Use a dedicated connection with default transaction handling. There are
no external effects here. A real worker acknowledges only after commit.
"""

import sqlite3


def initialise(db: sqlite3.Connection) -> None:
    db.executescript("""
        CREATE TABLE IF NOT EXISTS inventory (
            workspace TEXT NOT NULL,
            sku TEXT NOT NULL,
            units INTEGER NOT NULL CHECK (units >= 0),
            PRIMARY KEY (workspace, sku)
        );
        CREATE TABLE IF NOT EXISTS processed (
            workspace TEXT NOT NULL,
            event_id TEXT NOT NULL,
            sku TEXT NOT NULL,
            delta INTEGER NOT NULL,
            PRIMARY KEY (workspace, event_id)
        );
    """)


def apply_event(
    db: sqlite3.Connection, workspace: str, event_id: str, sku: str, delta: int
) -> bool:
    """Return True for an applied event and False for a matching replay."""
    if db.in_transaction:
        raise ValueError("Use a connection with no active transaction")
    if not all((workspace, event_id, sku)) or type(delta) is not int:
        raise ValueError("Missing identifier or invalid quantity")
    with db:
        cursor = db.execute(
            """INSERT INTO processed (workspace, event_id, sku, delta)
               VALUES (?, ?, ?, ?)
               ON CONFLICT (workspace, event_id) DO NOTHING""",
            (workspace, event_id, sku, delta),
        )
        if cursor.rowcount == 0:
            previous = db.execute(
                "SELECT sku, delta FROM processed WHERE workspace=? AND event_id=?",
                (workspace, event_id),
            ).fetchone()
            if previous != (sku, delta):
                raise ValueError("The same event ID was reused with different inputs")
            return False

        changed = db.execute(
            """UPDATE inventory SET units = units + ?
               WHERE workspace=? AND sku=?""",
            (delta, workspace, sku),
        )
        if changed.rowcount != 1:
            raise LookupError("Unknown inventory item")
    return True
