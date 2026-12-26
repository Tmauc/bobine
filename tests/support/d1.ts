import type { DatabaseSync, SQLInputValue } from "node:sqlite";
import type { D1DatabaseLike, D1StatementLike } from "../../src/lib/db/d1Driver";

/** Gives a real SQLite database the interface of a D1 binding, for the routes. */
export function asD1(db: DatabaseSync): D1DatabaseLike {
  const statement = (sql: string, values: SQLInputValue[] = []): D1StatementLike => ({
    bind: (...next) => statement(sql, next as SQLInputValue[]),
    all: () => Promise.try(() => ({ results: db.prepare(sql).all(...values) })),
    run: () => Promise.try(() => db.prepare(sql).run(...values)),
  });
  return {
    prepare: (sql) => statement(sql),
    exec: (sql) =>
      Promise.try(() => {
        db.exec(sql);
      }),
  };
}
