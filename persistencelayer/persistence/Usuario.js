class Usuario {
  #id;
  #nome;
  #email;
  #senha;
  #idade;

  get id() { return this.#id; }
  set id(id) { this.#id = id; }

  get nome() { return this.#nome; }
  set nome(nome) { this.#nome = nome; }

  get email() { return this.#email; }
  set email(email) { this.#email = email; }

  get senha() { return this.#senha; }
  set senha(senha) { this.#senha = senha; }

  get idade() { return this.#idade; }
  set idade(idade) { this.#idade = idade; }

  toJSON() {
    return {
      id: this.#id,
      nome: this.#nome,
      email: this.#email,
      senha: this.#senha,
      idade: this.#idade
    }
  }
}

module.exports = Usuario;