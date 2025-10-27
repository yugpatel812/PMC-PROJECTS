import { EntitySchema } from "typeorm";

/*
SCHEMA DEFINATION
Expense{
id,title,amount,category,date
}
*/

export const Expense = new EntitySchema({
  name: "Expense",
  tableName: "expenses",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    title: {
      type: "varchar",
      nullable: false,
    },
    amount: {
      type: "decimal",
      nullable: false,
    },
    category: {
      type: "varchar",
      nullable: false,
    },
    date: {
      type: "date",
      nullable: false,
    },
  },
});
