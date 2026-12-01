-- ENT-1: タスク（テーブル todos）
CREATE TABLE todos (
  todoId INTEGER PRIMARY KEY,
  todoTitle TEXT NOT NULL,
  todoCompleted INTEGER NOT NULL
);
