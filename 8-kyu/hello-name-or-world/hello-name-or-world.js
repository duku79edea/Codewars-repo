function hello(name = "World") {
  if (!name) return 'Hello, World!'
  const modifiedName = name[0].toUpperCase() + name.slice(1).toLowerCase();
  return `Hello, ${modifiedName}!`
}