# Lesson 1: What Is a Category?

> Leinster, *Basic Category Theory* — Introduction + Section 1.1, Definition 1.1.1
>
> Reference: [Glossary](https://edenrochmansharabi.github.io/learn-category-theory/reference/glossary.html) ·
> [Interactive version (with quizzes)](https://edenrochmansharabi.github.io/learn-category-theory/lessons/0001-what-is-a-category.html)

---

## Why Category Theory?

Imagina que eres un ingeniero que ha trabajado con matrices, con grafos, con tipos de datos en Python, con redes neuronales. En cada uno de estos mundos has visto las mismas ideas aparecer una y otra vez:

- Componer transformaciones: un pipeline de ML es una cadena de funciones.
- La operacion "no hacer nada": la matriz identidad, la funcion `lambda x: x`, el `nn.Identity()` de PyTorch.
- Invertir una operacion: matrices invertibles, funciones biyectivas, encoders/decoders.
- La idea de que el orden no importa cuando encadenas: $(A \cdot B) \cdot C = A \cdot (B \cdot C)$ para matrices.

Estos no son accidentes. Son manifestaciones de una estructura mas profunda. **Category theory** es el lenguaje que captura esta estructura, y al aprenderlo vas a poder:

1. **Ver conexiones** entre areas que parecen no tener nada que ver — algebra lineal, teoria de grupos, tipos en programacion, bases de datos.
2. **Transferir intuiciones** de un dominio a otro: si entiendes un patron en espacios vectoriales, la misma idea funciona en grupos, en tipos, en grafos.
3. **Descubrir estructura gratis**: muchos teoremas en category theory son tan generales que se aplican a docenas de situaciones concretas a la vez.
4. **Entender programacion funcional** a un nivel profundo: functors, monads, natural transformations — todo viene de aqui.

> "Category theory takes a bird's eye view of mathematics. From high in the sky, details become invisible, but we can spot patterns that were impossible to detect from ground level."
> — Leinster, p. 1

### The Central Theme: Universal Properties

El libro de Leinster tiene un hilo conductor que merece mencion desde el principio: las **universal properties**. La idea es esta: puedes *definir* un objeto matematico no por como esta construido por dentro, sino por como se relaciona con *todos los demas objetos*.

Un ejemplo que ya conoces: el espacio vectorial $\mathbb{R}^n$ con base estandar $\{e_1, \ldots, e_n\}$ tiene la propiedad de que *cualquier* funcion $f: \{e_1, \ldots, e_n\} \to W$ (donde $W$ es un espacio vectorial) se extiende a *exactamente un* mapa lineal $\tilde{f}: \mathbb{R}^n \to W$. Esta propiedad **caracteriza** a $\mathbb{R}^n$ con su base — no necesitas saber como esta construido, solo como se relaciona con los demas.

Esta es una universal property. Para poder hablar de ellas con precision, necesitamos el lenguaje de categorias. Eso es lo que vamos a construir ahora.

---

## The Definition — Piece by Piece

Vamos a construir la definicion pieza por pieza, motivando cada componente. Al final la veremos completa.

### Piece 1: Objects — What things are we studying?

Cada rama de las matematicas tiene sus "cosas": conjuntos, espacios vectoriales, grupos, grafos, tipos de datos. Estos son los **objects** de una categoria. Pero aqui viene algo crucial:

> **Key Insight**
>
> En category theory, **los objetos por si solos no son lo importante**. Un objeto es como una caja negra — no miras adentro. Lo que importa es como se relaciona con los demas objetos a traves de los morphisms. Esta es una de las ideas mas profundas de la teoria: *la identidad de un objeto esta determinada por sus relaciones*.
>
> Piensa en una analogia de machine learning: un embedding no te dice que "es" una palabra — te dice como se *relaciona* con todas las demas palabras. La posicion en el espacio de embeddings es lo que define su significado. Category theory hace lo mismo con los objetos matematicos.

### Piece 2: Morphisms — How do things relate?

Entre cada par de objetos, tenemos una coleccion de **morphisms** (tambien llamados *maps* o *arrows*). Estos son los protagonistas de la historia. Un morphism $f: A \to B$ es una "flecha" de $A$ a $B$.

¿Por que importan? Porque capturan la idea de **transformacion que preserva estructura**:

- Entre conjuntos: funciones (preservan... bueno, la "estructura" de ser un conjunto es minima, asi que cualquier funcion vale).
- Entre espacios vectoriales: mapas lineales (preservan suma y producto escalar).
- Entre grupos: homomorfismos (preservan la operacion de grupo).
- En programacion: funciones entre tipos. Una funcion `f: int → string` transforma datos de un tipo a otro.

La notacion $\mathscr{A}(A, B)$ o $\text{Hom}(A, B)$ denota *la coleccion de todos los morphisms de $A$ a $B$*.

### Piece 3: Composition — Chaining transformations

Si tengo un morphism $f: A \to B$ y otro $g: B \to C$, puedo **componerlos** para obtener $g \circ f: A \to C$.

$$A \xrightarrow{f} B \xrightarrow{g} C \quad \Longrightarrow \quad A \xrightarrow{g \circ f} C$$

¿Por que es esta pieza tan fundamental? Porque **componer es lo que hacemos todo el tiempo**:

- **En algebra lineal:** multiplicar matrices es componer transformaciones lineales.
- **En programacion:** un pipeline `data |> clean |> transform |> predict` es composicion.
- **En ML:** una red neuronal es una composicion de capas: $\text{output} = f_n \circ \cdots \circ f_2 \circ f_1(\text{input})$.

El requisito es natural: **el output de $f$ tiene que ser un input valido para $g$**. Es decir, el codominio de $f$ tiene que ser el dominio de $g$. Esto es exactamente como el type checking en programacion: `g(f(x))` solo funciona si el tipo de retorno de `f` coincide con el tipo de parametro de `g`.

### Piece 4: Identity — The "do nothing" morphism

Para cada objeto $A$, existe un morphism especial $1_A: A \to A$ que no hace nada — la **identity**.

¿Por que necesitamos un "no hacer nada"? Porque es el **punto de referencia**. Sin el, no podriamos hablar de inversas, no podriamos definir isomorfismos, y la teoria se derrumba. Es como el cero para la suma, o el uno para la multiplicacion, o `nn.Identity()` en una red neuronal: a veces necesitas un placeholder que no altera nada.

### Piece 5: The Axioms — Why these rules?

Solo pedimos dos cosas, y ambas son completamente naturales:

**Associativity:** $(h \circ g) \circ f = h \circ (g \circ f)$.
Esto significa que puedes escribir $h \circ g \circ f$ sin ambiguedad. En la practica: cuando encadenas tres transformaciones, no importa si primero compones las dos primeras o las dos ultimas. Lo mismo pasa con la multiplicacion de matrices: $(AB)C = A(BC)$. Esto es lo que hace que los pipelines funcionen — no necesitas parentesis.

**Identity laws:** $f \circ 1_A = f = 1_B \circ f$ para todo $f: A \to B$.
Componer con "no hacer nada" no cambia nada. Si en tu pipeline pones un `nn.Identity()` antes o despues de una capa, la red no cambia.

Estos axiomas son tan naturales que es dificil imaginar un sistema de composicion que no los cumpla. Y esa es exactamente la razon por la que las categorias aparecen *en todas partes*.

---

## The Full Definition

Ahora que entiendes cada pieza y su motivacion, aqui esta la definicion completa:

> **Definition 1.1.1 (Category)**
>
> A **category** $\mathscr{A}$ consists of:
>
> - A collection $\text{ob}(\mathscr{A})$ of **objects**;
> - For each pair of objects $A, B$, a collection $\mathscr{A}(A, B)$ of **morphisms** from $A$ to $B$;
> - For each triple of objects $A, B, C$, a **composition** function:
>   $$\mathscr{A}(B, C) \times \mathscr{A}(A, B) \to \mathscr{A}(A, C), \quad (g, f) \mapsto g \circ f;$$
> - For each object $A$, an **identity** morphism $1_A \in \mathscr{A}(A, A)$;
>
> satisfying:
>
> - **Associativity:** $(h \circ g) \circ f = h \circ (g \circ f)$ whenever the compositions make sense;
> - **Identity laws:** $f \circ 1_A = f = 1_B \circ f$ for all $f \in \mathscr{A}(A, B)$.

**Notation Cheat Sheet:**

| Notation | Meaning |
|----------|---------|
| $A \in \mathscr{A}$ | $A \in \text{ob}(\mathscr{A})$ |
| $f: A \to B$ | $f \in \mathscr{A}(A, B)$ |
| $gf$ | $g \circ f$ (shorthand) |
| $\text{Hom}(A, B)$ | alternative for $\mathscr{A}(A, B)$ |
| $A$ / $B$ | domain / codomain of $f$ |

---

## Three Categories You Already Know

Lo mas probable es que ya hayas trabajado con categorias sin saberlo.

### 1. **Set** — The category of sets

| | |
|---|---|
| **Objects:** | All sets ( $\mathbb{N}$, $\mathbb{R}$, $\{1, 2, 3\}$, $\emptyset$, ...) |
| **Morphisms:** | Functions between sets |
| **Composition:** | $(g \circ f)(x) = g(f(x))$ |
| **Identity:** | $1_A(x) = x$ for all $x \in A$ |

**¿Por que importa?** **Set** es la categoria mas basica, y es el "suelo" sobre el que se construyen las demas. Casi todas las categorias que veras tienen objetos que son "conjuntos con estructura extra" y morphisms que son "funciones que preservan esa estructura".

**Conexion con programacion:** En un lenguaje con tipado, los tipos son como objetos y las funciones entre tipos son los morphisms. `int`, `str`, `list[float]` son objetos; `str(42)` es un morphism de `int` a `str`; `lambda x: x` es la identidad.

### 2. **Vect**$_k$ — The category of vector spaces

| | |
|---|---|
| **Objects:** | Vector spaces over a field $k$ (e.g., $\mathbb{R}^2$, $\mathbb{R}^n$, ...) |
| **Morphisms:** | Linear maps |
| **Composition:** | Composition of linear maps (= matrix multiplication) |
| **Identity:** | $1_V: V \to V$, $v \mapsto v$ (= identity matrix $I_n$) |

**¿Por que importa?** Verificar los axiomas es un ejercicio que ya dominas sin saberlo:

- La composicion de dos mapas lineales es lineal. ✓
- La multiplicacion de matrices es asociativa: $(AB)C = A(BC)$. ✓
- $I_n \cdot A = A = A \cdot I_m$. ✓

**Conexion con AI/DS:** En deep learning, cada capa lineal es un morphism en **Vect**$_\mathbb{R}$. Una red neuronal sin activaciones no lineales es literalmente una composicion de morphisms en esta categoria. Las activaciones no lineales "te sacan" de la categoria — por eso las redes lineales son limitadas y las activaciones son necesarias.

### 3. **Grp** — The category of groups

| | |
|---|---|
| **Objects:** | Groups ( $\mathbb{Z}$, $S_n$, $\text{GL}_n(\mathbb{R})$, ...) |
| **Morphisms:** | Group homomorphisms: $\phi(ab) = \phi(a)\phi(b)$ |
| **Composition:** | Composition of homomorphisms |
| **Identity:** | $1_G: G \to G$, $g \mapsto g$ |

**¿Por que importa?** Los grupos capturan la idea de **simetria**. Los homomorfismos son las formas de "traducir" un tipo de simetria a otro, preservando la estructura.

**Ejemplo concreto:** El determinante es un homomorfismo $\det: \text{GL}_n(\mathbb{R}) \to \mathbb{R}^*$. Satisface $\det(AB) = \det(A)\det(B)$. Es un morphism en **Grp**.

---

## The Pattern — And Why It Matters

En los tres ejemplos vimos el mismo patron:

1. Objetos con cierta **estructura**
2. Morphisms que **preservan** esa estructura
3. Composition que es **asociativa** con **identidades**

**Cualquier teorema que demuestres solo usando los axiomas de categoria se aplica a todas las categorias a la vez.** No necesitas demostrarlo por separado para conjuntos, para espacios vectoriales, para grupos. Lo demuestras una vez, en el lenguaje abstracto, y obtienes infinitos teoremas concretos gratis.

Esto es exactamente como la programacion generica: en vez de escribir `sort_ints`, `sort_strings`, `sort_floats`, escribes `sort<T>` una sola vez y funciona para cualquier tipo `T` que tenga comparacion. Category theory es "programacion generica para las matematicas".

Pero Leinster enfatiza un punto que rompe la intuicion inicial: la definicion es *mas general* de lo que parece. Los objetos **no necesitan ser conjuntos**, y los morphisms **no necesitan ser funciones**.

> "The objects of a category need not be remotely like sets. The maps in a category need not be remotely like functions."
> — Leinster, p. 13

---

## Isomorphisms — When Are Two Things "The Same"?

Una de las preguntas mas importantes en matematicas es: ¿cuando son dos objetos "esencialmente iguales"? Category theory da una respuesta elegante y uniforme.

> **Definition 1.1.4 (Isomorphism)**
>
> A morphism $f: A \to B$ in a category $\mathscr{A}$ is an **isomorphism** if there exists $g: B \to A$ such that:
>
> $$g \circ f = 1_A \quad \text{and} \quad f \circ g = 1_B.$$
>
> We call $g$ the **inverse** of $f$ and write $g = f^{-1}$. If an isomorphism exists, we write $A \cong B$.

La misma definicion captura ideas muy diferentes dependiendo de la categoria:

| Category | Isomorphism means... | Intuition |
|----------|---------------------|-----------|
| **Set** | Bijection | Misma cantidad de elementos |
| **Vect**$_k$ | Invertible linear map | Misma dimension |
| **Grp** | Bijective homomorphism | Misma estructura de grupo |

**Filosofia importante:** En category theory, la pregunta correcta no es "¿son $A$ y $B$ iguales?" sino "¿son $A$ y $B$ isomorfos?". En programacion, esto es como la idea de que dos implementaciones de una interfaz son "iguales" si hacen lo mismo, aunque el codigo sea diferente.

---

## Commutative Diagrams — Equations Made Visual

En teoria de categorias usamos **commutative diagrams** constantemente. Son una forma visual de expresar ecuaciones.

Un diagrama **commutes** cuando todos los caminos entre los mismos dos objetos dan el mismo composite:

```
    f
A ───→ B
|       |
h|       |g
|       |
↓       ↓
C ───→ D
    j
```

This diagram commutes means: $g \circ f = j \circ h$.

Ir de $A$ a $D$ por arriba ( $A \xrightarrow{f} B \xrightarrow{g} D$ ) da el mismo resultado que ir por abajo ( $A \xrightarrow{h} C \xrightarrow{j} D$ ).

**Ejemplo concreto en Vect:** El diagrama de "cambio de base" conmuta: la ecuacion $P^{-1}M_1P = M_2$ es un diagrama conmutativo.

Los diagramas conmutativos son el "type checking" visual de la teoria de categorias. Muchas demostraciones consisten en "chase the diagram" — seguir las flechas.

---

## Where This Is Going

Ahora que tenemos el lenguaje basico de categorias, el camino del libro es:

1. **Functors** (Sec. 1.2): "mapas entre categorias". Si una categoria es un mundo, un functor es una traduccion entre mundos.
2. **Natural transformations** (Sec. 1.3): "mapas entre functors". Esto es lo que Eilenberg y Mac Lane realmente querian definir cuando inventaron la teoria.
3. **Adjoints** (Ch. 2): la joya de la corona. Relaciones "optimas" entre categorias.
4. **Universal properties** (throughout): la idea central que unifica todo.

Cada paso construye sobre el anterior. La leccion de hoy es el cimiento.

---

## Reading Assignment

Lee del libro de Leinster:

- **Introduction** (pp. 1–8): lee con atencion el Example 0.4 (universal property de espacios vectoriales con base). Los Examples 0.1 y 0.6 tambien son accesibles.
- **Section 1.1** (pp. 10–16): la definicion formal y los ejemplos. Concentra tu atencion en:
  - Definition 1.1.1 — leela dos veces, comparando con nuestra explicacion pieza por pieza
  - Examples 1.1.3 (a), (b), (d) — **Set**, **Grp**, **Vect**
  - Definition 1.1.4 — isomorphisms
  - Remark 1.1.2 (c) — commutative diagrams
  - Examples 1.1.8 — categorias "pequenas", un aperitivo de la Leccion 2

No te preocupes si no entiendes los ejemplos de topologia (1.1.3e, 1.1.7) o anillos (1.1.3c). Los saltaremos y los introduciremos solo cuando haga falta.

---

*For the interactive version with quizzes, open the [rendered lesson](https://edenrochmansharabi.github.io/learn-category-theory/lessons/0001-what-is-a-category.html).*
