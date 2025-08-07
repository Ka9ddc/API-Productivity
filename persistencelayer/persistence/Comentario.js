class Comentario {
  #id;
  #texto;
  #autor;
  #post;
  #parent;

  get id() { return this.#id; }
  set id(id) { this.#id = id; }

  get texto() { return this.#texto; }
  set texto(texto) { this.#texto = texto; }

  get autor() { return this.#autor; }
  set autor(autor) { this.#autor = autor; }

  get post() { return this.#post; }
  set post(post) { this.#post = post; }

  get parent() { return this.#parent; }
  set parent(parent) { this.#parent = parent; }

  toJSON() {
    return {
      id: this.#id,
      texto: this.#texto,
      autor: this.#autor,
      post: this.#post,
      parent: this.#parent,
    }
  }
}

module.exports = Comentario;