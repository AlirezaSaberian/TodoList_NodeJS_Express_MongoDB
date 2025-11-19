const Todo = require("../model/todo");
const { completeTodo } = require("./admin");

exports.getIndex = async (req, res) => {
  const completedTodos = await Todo.countDocuments({ completed: true });
  const todos = await Todo.find();
  res.render("index", {
    pageTitle: "Daily Tasks",
    todos,
    completedTodos,
    remainingTodos: todos.length - completedTodos,
  });
};
