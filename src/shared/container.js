class Container {
  constructor() {
    this.dependencies = new Map();
  }

  register(name, dependency) {
    this.dependencies.set(name, dependency);
  }

  resolve(name) {
    if (!this.dependencies.has(name)) {
      throw new Error(`Dependency "${name}" is not registered in container.`);
    }

    return this.dependencies.get(name);
  }
}

module.exports = new Container();
