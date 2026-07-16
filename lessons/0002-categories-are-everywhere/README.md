# Lesson 2: Categories Are Everywhere

> Leinster, *Basic Category Theory* -- Section 1.1, Examples 1.1.8, Constructions 1.1.9--1.1.11
>
> Reference: [Glossary](https://edenrochmansharabi.github.io/learn-category-theory/reference/glossary.html) ·
> [Interactive version (with quizzes)](https://edenrochmansharabi.github.io/learn-category-theory/lessons/0002-categories-are-everywhere.html)

---

## Opening: Beyond "Big" Categories

En la Leccion 1 vimos tres categorias "grandes": **Set** (conjuntos y funciones), **Vect**$_\mathbb{R}$ (espacios vectoriales y mapas lineales), y **Grp** (grupos y homomorfismos). Todas tenian el mismo sabor: una coleccion enorme de objetos matematicos con algun tipo de estructura, y las transformaciones que la preservan.

Es facil salir de ahi pensando que las categorias son simplemente "colecciones grandes de cosas con flechas que preservan estructura". Pero eso seria perder el punto mas profundo.

**La sorpresa de esta leccion:** las categorias pueden ser *diminutas* -- con cero, uno, dos, tres objetos. Y las estructuras mas familiares de las matematicas -- los grupos, los ordenes, los monoides -- *son* categorias disfrazadas. Los axiomas de categoria (composicion asociativa + identidad) capturan algo verdaderamente fundamental, mucho mas general de lo que parece a primera vista.

> "The objects of a category need not be remotely like sets. The maps in a category need not be remotely like functions."
> -- Leinster, p. 13

---

## 1. Small Categories as Diagrams

Empecemos con el caso extremo: categorias con muy pocos objetos. Estas categorias se pueden dibujar completamente como pequenos grafos (puntos y flechas). Por convencion, **no dibujamos los morphisms identidad** -- sabemos que siempre estan ahi, asi que no los marcamos para mantener los diagramas limpios.

### The empty category **0**

La categoria mas simple que existe: **sin objetos y sin morphisms**. Nada de nada.

Es esto realmente una categoria? Revisemos los axiomas:

- **Composition:** no hay nada que componer, asi que la regla se satisface trivialmente (vacuously true -- cuando no hay casos que verificar, la regla se cumple automaticamente).
- **Identities:** no hay objetos, asi que no hay identidades que proporcionar.
- **Associativity:** no hay morfismos que componer, asi que es trivialmente cierta.

Es como el conjunto vacio $\emptyset$: no tiene elementos, pero es un conjunto perfectamente valido. De hecho, la categoria **0** es "el conjunto vacio de las categorias".

```
    (empty)
```

### The one-object category **1**

Un objeto, y **un unico morphism**: la identidad de ese objeto. Nada mas.

```
    *
```

El punto es el unico objeto. No dibujamos la identidad (sabemos que esta ahi). Esta categoria es el analogo categorico de un conjunto con un solo elemento: $\{*\}$.

### The arrow category **2**

Dos objetos $A$ y $B$, y **un morphism** $f: A \to B$ (ademas de las identidades $1_A$ y $1_B$).

```
         f
    A -------> B
```

> **Key Point -- Abstract objects**
>
> Es importante entender que $A$ y $B$ **no son conjuntos**. No tienen "elementos" dentro. Son objetos abstractos -- puntos en un diagrama. Y $f$ no es una "funcion" que manda elementos de $A$ a elementos de $B$; es simplemente una flecha de $A$ a $B$. No sabemos (ni nos importa) que "hay adentro" de $A$ o $B$.
>
> En programacion, es como declarar `interface A {}` y `interface B {}` sin especificar ningun metodo o campo. Solo sabemos que existe un morphism de uno al otro.

Cuantos morphisms hay en total en **2**? Tres: $1_A$, $1_B$, y $f$. Las unicas composiciones posibles son:

- $f \circ 1_A = f$ (ley de identidad)
- $1_B \circ f = f$ (ley de identidad)
- $1_A \circ 1_A = 1_A$, $1_B \circ 1_B = 1_B$ (identidad consigo misma)

No hay combinaciones que nos den algo nuevo.

### A triangle category

Tres objetos $A$, $B$, $C$, con morphisms $f: A \to B$, $g: B \to C$, y el compuesto $g \circ f: A \to C$. El diagrama forma un triangulo:

```
    A -------> B
     \         |
      \        |
  g o f \      | g
        \      |
         \     |
          v    v
            C
```

Este diagrama **conmuta**: el camino directo $A \to C$ (via $g \circ f$) da el mismo resultado que el camino $A \to B \to C$ (componer $f$ luego $g$). Eso es asi *por definicion*, ya que $g \circ f$ es el compuesto.

### A commutative square category

Cuatro objetos con morphisms que forman un cuadrado conmutativo, donde hay dos caminos de $A$ a $D$ y ambos dan el mismo compuesto:

```
        f
    A ------> B
    |         |
  h |         | k
    |         |
    v         v
    C ------> D
        j
```

Si el cuadrado conmuta, esto significa $k \circ f = j \circ h$ -- ir por arriba-derecha es lo mismo que ir por izquierda-abajo.

La categoria completa tiene 4 objetos y, ademas de las 4 identidades y los 4 morphisms del borde, tambien incluye los compuestos $k \circ f$ (= $j \circ h$) de $A$ a $D$. Asi que en total tiene **9 morphisms**: 4 identidades + 4 flechas del borde + 1 compuesto diagonal.

---

## 2. Discrete Categories -- Sets in Disguise

Una **discrete category** (categoria discreta) es una categoria donde los unicos morphisms son las identidades. No hay flechas entre objetos distintos -- cada objeto esta completamente aislado.

```
    A       B       C       D
```

Cuatro puntos, sin flechas (las identidades estan, pero no las dibujamos). Esto es esencialmente **un conjunto** -- una coleccion de cosas sin ninguna relacion entre ellas.

> **Insight**
>
> Toda categoria discreta es "simplemente un conjunto visto como categoria". Y al reves, todo conjunto se puede ver como una categoria discreta. Esto nos dice que los conjuntos son un caso especial de las categorias -- las categorias "mas aburridas" posibles, donde no hay ninguna relacion interesante entre los objetos.

---

## 3. A Group IS a Category

Esta es **la idea mas importante de esta leccion**. Vamos paso a paso.

### Motivation: What if we take the axioms literally?

Los axiomas de una categoria dicen: objetos, morphisms entre ellos, composicion asociativa, identidades. En la Leccion 1 los objetos eran "grandes" (conjuntos, espacios vectoriales). Pero nada en los axiomas *exige* que haya muchos objetos.

**Pregunta:** que pasa si una categoria tiene *un solo objeto*?

### One object, many morphisms

Llamemos al unico objeto $\star$. Como solo hay un objeto, todos los morphisms van de $\star$ a $\star$ -- son "loops", flechas que salen de $\star$ y vuelven a $\star$:

```
      a       e       b
     ___     ___     ___
    /   \   /   \   /   \
    |   v   |   v   |   v
    +---*---+       +----+
```

Ahora veamos que dice la estructura de categoria:

- Hay **un unico hom-set**: $\mathscr{A}(\star, \star)$ = todos los morphisms de $\star$ a si mismo. Llamemos $M$ a esta coleccion.
- **Composition** toma dos morphisms de $M$ y produce otro en $M$:
  $$M \times M \to M, \quad (g, f) \mapsto g \circ f$$
  Es una *operacion binaria* en $M$.
- Hay una **identity** $1_\star \in M$.
- La composicion es **associative**.
- La identidad satisface $f \circ 1_\star = f = 1_\star \circ f$.

Para. Lee eso de nuevo. Un conjunto $M$ con una operacion binaria asociativa y un elemento identidad... eso es exactamente un **monoid**.

### Background: What is a monoid?

> **Definition -- Monoid**
>
> A **monoid** is a set $M$ together with:
>
> - A binary operation $\cdot\,: M \times M \to M$
> - An identity element $e \in M$
>
> satisfying:
>
> - **Associativity:** $(a \cdot b) \cdot c = a \cdot (b \cdot c)$ for all $a, b, c \in M$
> - **Identity law:** $e \cdot a = a \cdot e = a$ for all $a \in M$

Es como un grupo, pero **sin exigir inversas**. Algunos ejemplos:

> **Examples of monoids**
>
> - $(\mathbb{N}, +, 0)$: los numeros naturales $\{0, 1, 2, 3, \ldots\}$ con la suma. Asociativa: $(2 + 3) + 4 = 2 + (3 + 4) = 9$. Identidad: $0 + n = n$. Pero **no es un grupo**: el numero $3$ no tiene inverso en $\mathbb{N}$ (no hay un numero natural que al sumarle $3$ de $0$, porque $-3 \notin \mathbb{N}$).
> - $(\mathbb{N}, \times, 1)$: los naturales con la multiplicacion. Asociativa. Identidad: $1 \times n = n$. No es un grupo: $2$ no tiene inverso ($1/2 \notin \mathbb{N}$).
> - $(\text{strings}, \text{concatenation}, \text{""})$: las cadenas de texto con concatenacion. Asociativa: `("ab" + "cd") + "ef" = "ab" + ("cd" + "ef") = "abcdef"`. Identidad: la cadena vacia `""`. No es un grupo: no puedes "des-concatenar".

Un **group** (grupo) es un monoid donde, ademas, *todo elemento tiene un inverso*: para cada $a$ existe $a^{-1}$ con $a \cdot a^{-1} = a^{-1} \cdot a = e$.

### The punchline: monoid = one-object category

> **Key Correspondence**
>
> A **monoid** is the same thing as a **category with exactly one object**.

La correspondencia es:

| Category with one object $\star$ | Monoid $(M, \cdot, e)$ |
|---|---|
| Morphisms $\star \to \star$ | Elements of $M$ |
| Composition $\circ$ | Operation $\cdot$ |
| Identity $1_\star$ | Identity element $e$ |
| Associativity of $\circ$ | Associativity of $\cdot$ |

Y si ademas **todo morphism es un isomorfismo** (es decir, todo morphism tiene un inverso), entonces el monoid es un **grupo**:

> **Key Correspondence**
>
> A **group** is the same thing as a **category with exactly one object where every morphism is an isomorphism**.

| Category with one object $\star$, all morphisms invertible | Group $(G, \cdot, e)$ |
|---|---|
| Morphisms $\star \to \star$ | Elements of $G$ |
| Composition $\circ$ | Group operation $\cdot$ |
| Identity morphism $1_\star$ | Identity element $e$ |
| Every morphism invertible | Every element has an inverse |

### Concrete example: $\mathbb{Z}/3\mathbb{Z}$ as a category

Tomemos el grupo $\mathbb{Z}/3\mathbb{Z} = \{0, 1, 2\}$ con la suma modulo 3. (Recordatorio: "modulo 3" significa que contamos de forma circular: $0, 1, 2, 0, 1, 2, \ldots$ Asi, $2 + 1 = 0$, $2 + 2 = 1$, etc.)

Viendolo como categoria:

- **Un unico objeto:** $\star$
- **Tres morphisms:** $0, 1, 2$ (estos son los "elementos" del grupo, pero ahora los vemos como flechas $\star \to \star$)
- **Composition:** es la suma modulo 3. Por ejemplo:
  - $1 \circ 1 = 2$ (porque $1 + 1 = 2$)
  - $1 \circ 2 = 0$ (porque $1 + 2 = 3 \equiv 0 \pmod{3}$)
  - $2 \circ 2 = 1$ (porque $2 + 2 = 4 \equiv 1 \pmod{3}$)
- **Identity:** el morphism $0$ (porque $0 + a = a$ para todo $a$)
- **Inverses:** el inverso de $1$ es $2$ (porque $1 + 2 = 0$), el inverso de $2$ es $1$, el inverso de $0$ es $0$. Todos los morphisms son invertibles -- como debe ser para un grupo.

```
         1              2
        --->            --->
       /    \          /    \
      /      v        /      v
     +--- * ---+     +--- * ---+
          ^                ^
          |    0 (id)      |
          +--- * ----------+
```

El morphism $1$ compuesto consigo mismo da $2$. Compuesto una vez mas da $0$ (la identidad). Es un "ciclo" de tres pasos que vuelve al principio.

### Why this matters

> **This is not a trick -- it is a deep insight**
>
> La idea de que "un grupo ES una categoria" **no es un juego de palabras ni un truco notacional**. Es una observacion profunda que revela lo siguiente:
>
> Los axiomas de categoria -- composicion asociativa + identidad -- son **tan generales** que una de las estructuras mas importantes de toda la matematica (los grupos) resulta ser un caso especial. Si hubieras aprendido categorias primero, verias los grupos como "un tipo particular de categoria" en vez de al reves.
>
> Esta perspectiva nos dice que es **esencial** en un grupo (composicion, identidad, inversas) y que es **accidental** (tener "elementos", que los elementos sean numeros o permutaciones, etc.). Lo esencial es la estructura de composicion -- exactamente lo que captura la categoria.

---

## 4. Monoids as Categories

La seccion anterior aplica igualmente a los monoids (que son como grupos pero sin inversas). Un monoid es una categoria con un solo objeto -- punto. No necesitamos que los morphisms sean invertibles.

> **Example -- $(\mathbb{N}, +, 0)$ as a category**
>
> - **One object:** $\star$
> - **Morphisms:** $0, 1, 2, 3, \ldots$ (infinitos morphisms, uno por cada numero natural)
> - **Composition:** suma. $3 \circ 5 = 8$. $0 \circ n = n$.
> - **Identity:** $0$
>
> Pero aqui **casi ningun morphism es invertible**. El morphism $3$ no tiene inverso (no hay un numero natural $n$ con $3 + n = 0$). El unico morphism invertible es $0$ (que es la identidad). Esto es un monoid, no un grupo.

> **Programming connection -- String concatenation**
>
> El monoide de las cadenas de texto $(\text{strings}, +, \text{""})$ tambien se puede ver como una categoria con un solo objeto:
>
> - **One object:** pensalo como "el tipo `String`"
> - **Morphisms:** cada cadena de texto es un morphism. `"hello"`, `"world"`, `"abc"`, `""` -- todos son flechas del objeto a si mismo.
> - **Composition:** concatenacion. `"hello" ∘ "world" = "helloworld"`.
> - **Identity:** `""` (la cadena vacia).
>
> En Haskell y Scala, la clase `Monoid` es exactamente esto. Si usas `reduce` o `fold` en un pipeline de datos, estas usando la estructura de monoide -- que ahora sabes que es una categoria con un objeto.

---

## 5. Preorders as Categories

### Background: What is a preorder?

> **Definition -- Preorder**
>
> A **preorder** on a set $S$ is a relation $\leq$ that is:
>
> - **Reflexive:** $a \leq a$ for all $a \in S$
> - **Transitive:** if $a \leq b$ and $b \leq c$, then $a \leq c$

Es decir: cada elemento se relaciona consigo mismo, y la relacion se "propaga" a lo largo de cadenas. No es necesario que cualesquiera dos elementos sean comparables (puede que ni $a \leq b$ ni $b \leq a$).

> **Examples of preorders**
>
> - **$(\mathbb{R}, \leq)$**: los numeros reales con el orden usual. $2 \leq 5$: si. $5 \leq 2$: no. Cualquiera dos numeros son comparables (este es un *orden total*).
> - **Subconjuntos de $\{1, 2\}$, ordenados por $\subseteq$**: los subconjuntos son $\emptyset$, $\{1\}$, $\{2\}$, $\{1,2\}$. Tenemos $\emptyset \subseteq \{1\}$ (si), $\{1\} \subseteq \{2\}$ (no). No todos los pares son comparables -- es un *orden parcial*.
> - **Divisibilidad en $\mathbb{N}$**: escribimos $a \mid b$ si $a$ divide a $b$ (es decir, $b = ka$ para algun $k$). Ejemplo: $3 \mid 12$ (porque $12 = 4 \times 3$), pero $3 \nmid 7$. Reflexiva: $a \mid a$ (porque $a = 1 \times a$). Transitiva: si $a \mid b$ y $b \mid c$, entonces $a \mid c$.

### How to make it a category

Dado un preorden $(S, \leq)$, construimos una categoria asi:

- **Objects:** los elementos de $S$
- **Morphisms:** entre $a$ y $b$, hay **exactamente un morphism** si $a \leq b$, y **ningun morphism** si $a \not\leq b$.

Es esto una categoria? Verifiquemos:

- **Identity:** necesitamos un morphism $a \to a$ para cada $a$. Lo hay? Si, porque $a \leq a$ (reflexividad).
- **Composition:** si hay un morphism $a \to b$ (es decir, $a \leq b$) y un morphism $b \to c$ (es decir, $b \leq c$), necesitamos un morphism $a \to c$ (es decir, $a \leq c$). Lo hay? Si, por transitividad.
- **Associativity:** entre $a$ y $c$ hay *a lo sumo un* morphism. Asi que si existen dos compuestos (como $(h \circ g) \circ f$ y $h \circ (g \circ f)$), ambos son el *unico* morphism de $a$ a $d$, y por lo tanto son iguales. La asociatividad es automatica.

> **Key Insight -- At most one morphism**
>
> En una categoria que viene de un preorden, entre cualesquiera dos objetos hay **a lo sumo un morphism**. Esto contrasta con categorias como **Set** (donde hay muchisimas funciones entre dos conjuntos) o las categorias de un solo objeto (donde puede haber infinitos morphisms del objeto a si mismo). La propiedad "a lo sumo un morphism entre cada par" es la marca de los preordenes.

### Concrete example: subsets of $\{1, 2\}$

Los subconjuntos de $\{1, 2\}$ son: $\emptyset$, $\{1\}$, $\{2\}$, $\{1,2\}$. Ordenados por inclusion $\subseteq$:

```
          {1, 2}
          /    \
         /      \
       {1}      {2}
         \      /
          \    /
            {}
```

Este es un **Hasse diagram** (diagrama de Hasse). Las flechas van de "menor" a "mayor" segun $\subseteq$. Las relaciones que se pueden deducir por transitividad (como $\emptyset \subseteq \{1,2\}$) no se dibujan porque son redundantes -- se obtienen componiendo flechas.

Los morphisms en la categoria completa son:

- 4 identidades (una por cada subconjunto)
- $\emptyset \to \{1\}$, $\emptyset \to \{2\}$, $\{1\} \to \{1,2\}$, $\{2\} \to \{1,2\}$ (inclusion directa)
- $\emptyset \to \{1,2\}$ (por transitividad)
- **No hay** morphism $\{1\} \to \{2\}$ ni $\{2\} \to \{1\}$ (porque $\{1\} \not\subseteq \{2\}$ y viceversa)

### Partial orders (posets)

Un **partial order** (orden parcial, o *poset*) es un preorden con una condicion adicional:

> **Definition -- Partial order (poset)**
>
> A preorder $(S, \leq)$ is a **partial order** if it is **antisymmetric**:
>
> $$\text{If } a \leq b \text{ and } b \leq a, \text{ then } a = b.$$

En terminos de la categoria: si hay un morphism $a \to b$ *y* un morphism $b \to a$, entonces $a = b$. Es decir, si dos objetos son isomorfos en la categoria, entonces son iguales. (Recuerda que un isomorfismo requiere flechas en ambas direcciones.)

Todos los ejemplos que vimos ($\mathbb{R}$ con $\leq$, subconjuntos con $\subseteq$, divisibilidad) son de hecho ordenes parciales, no solo preordenes.

---

## 6. The Opposite Category

Hay una construccion simple pero sorprendentemente poderosa: dado cualquier categoria, podemos "dar vuelta todas las flechas".

> **Construction 1.1.9 -- Opposite category**
>
> Given a category $\mathscr{A}$, its **opposite category** $\mathscr{A}^{\text{op}}$ has:
>
> - **Objects:** the same objects as $\mathscr{A}$
> - **Morphisms:** for each morphism $f: A \to B$ in $\mathscr{A}$, there is a morphism $f^{\text{op}}: B \to A$ in $\mathscr{A}^{\text{op}}$
> - **Composition:** $f^{\text{op}} \circ g^{\text{op}} = (g \circ f)^{\text{op}}$ (note the reversal!)
> - **Identity:** $(1_A)^{\text{op}} = 1_A$

Los mismos objetos, las mismas flechas, pero cada flecha apunta en la direccion contraria. Es como mirar la categoria en un espejo.

> **Example -- Opposite of a preorder**
>
> Si tenemos $(\mathbb{R}, \leq)$ como categoria (un morphism de $a$ a $b$ cuando $a \leq b$), la categoria opuesta corresponde a $(\mathbb{R}, \geq)$: un morphism de $a$ a $b$ cuando $a \geq b$.
>
> Es decir: el opuesto de "menor o igual" es "mayor o igual". Invertir las flechas invierte el orden.

> **Example -- Opposite of the arrow category**
>
> La categoria **2** tiene un morphism $f: A \to B$. Su opuesta $\mathbf{2}^{\text{op}}$ tiene un morphism $f^{\text{op}}: B \to A$. Sigue siendo una categoria con dos objetos y una flecha no trivial -- de hecho, $\mathbf{2}^{\text{op}} \cong \mathbf{2}$ (es "la misma" categoria, solo que con los nombres cambiados).

### The principle of duality

> **Remark 1.1.10 -- Duality**
>
> La existencia de la categoria opuesta nos regala un principio poderoso: **todo resultado sobre categorias tiene un "dual"**, que se obtiene invirtiendo todas las flechas. Si pruebas un teorema en una categoria $\mathscr{A}$, automaticamente obtienes un teorema "espejo" en $\mathscr{A}^{\text{op}}$.
>
> Esto es como obtener dos teoremas por el precio de uno. Mas adelante veremos muchos ejemplos: por cada concepto (como "producto") hay un concepto dual ("coproducto"), y no necesitas nueva maquinaria para estudiarlo.

---

## 7. Summary Table

Aqui esta el panorama completo de los ejemplos que hemos visto:

| Structure | Objects | Morphisms | # Objects | # Morphisms between any pair |
|---|---|---|---|---|
| Category (general) | Anything | Anything | Any | Any number |
| Monoid | (one object) | Elements of the monoid | 1 | Many (from $\star$ to $\star$) |
| Group | (one object) | Elements of the group | 1 | Many (all invertible) |
| Preorder | Elements of the set | At most 1 per pair | Many | 0 or 1 |
| Discrete category | Elements of a set | Only identities | Many | 0 or 1 (only self) |

Observa los dos extremos: los **monoides/grupos** tienen un solo objeto pero potencialmente infinitos morphisms; los **preordenes** tienen muchos objetos pero a lo sumo un morphism entre cada par. Las categorias generales pueden tener muchos de ambos. Las categorias discretas son el caso minimo: muchos objetos, ningun morphism no trivial.

---

## 8. Where This Is Going: A Preview of Functors

Ahora que sabemos que las categorias pueden ser grupos, monoides, preordenes, etc., surge una pregunta natural: que es un **functor** (mapa entre categorias) en cada uno de estos casos?

Un functor $F: \mathscr{A} \to \mathscr{B}$ es, informalmente, una "traduccion" que manda objetos a objetos y morphisms a morphisms, preservando la composicion y la identidad. (Lo definiremos con precision en la Leccion 3.)

Pero ya podemos anticipar:

| Si $\mathscr{A}$ y $\mathscr{B}$ son... | Un functor $F: \mathscr{A} \to \mathscr{B}$ es... |
|---|---|
| Groups (1-object categories, all morphisms invertible) | A **group homomorphism** |
| Monoids (1-object categories) | A **monoid homomorphism** |
| Preorders (at most 1 morphism per pair) | An **order-preserving map** ($a \leq b \Rightarrow F(a) \leq F(b)$) |

**Esto es el poder de la abstraccion.** En vez de definir "homomorfismo de grupo", "homomorfismo de monoide", y "mapa que preserva el orden" como tres conceptos separados, la teoria de categorias dice: *todos son functores*. Un solo concepto unifica los tres. Y cualquier teorema sobre functores se aplica simultaneamente a todos estos casos.

> **Programming connection**
>
> Si conoces el concepto de `Functor` en Haskell o Scala (con el metodo `fmap` o `map`), no es casualidad que se llame igual. Un `Functor` en programacion funcional es exactamente un functor desde una categoria a si misma -- lo veremos con detalle en la Leccion 3.

---

## Reading Assignment

> **Primary source**
>
> Lee del libro de Leinster:
>
> - **Section 1.1, Examples 1.1.8** (pp. 13--15): estos son exactamente los ejemplos que cubrimos en esta leccion. Leinster los presenta de forma mas concisa; nuestra version tiene mas motivacion y detalle. Lee su presentacion y compara.
>   - (a) Small categories -- **0**, **1**, **2**, y mas
>   - (b) Discrete categories
>   - (c) Monoids and groups as categories
>   - (d) A monoid example
>   - (e) Preorders and posets as categories
> - **Construction 1.1.9** (p. 15): la categoria opuesta $\mathscr{A}^{\text{op}}$
> - **Remark 1.1.10** (p. 15): el principio de dualidad
> - **Construction 1.1.11** (p. 16): la categoria producto $\mathscr{A} \times \mathscr{B}$ (leela, pero la cubriremos mas adelante cuando la necesitemos)
>
> **Meta-consejo:** Al leer estos ejemplos, la pregunta clave no es "entiendo la definicion?" sino "puedo verificar los axiomas yo mismo?". Para cada ejemplo, intenta comprobar: que es la composicion? es asociativa? cual es la identidad? satisface la ley de identidad?

---

*For the interactive version with quizzes, open the [rendered lesson](https://edenrochmansharabi.github.io/learn-category-theory/lessons/0002-categories-are-everywhere.html).*
