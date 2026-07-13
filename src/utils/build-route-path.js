// /users/:id
// regex = expressão regular - encontrar td que começa com "algo"

export function buildRoutePath(path) {
  const routeParametersRegex = /(:[a-zA-Z]+)/g;

    console.log(Array.from(path.matchAll(routeParametersRegex)));
}
