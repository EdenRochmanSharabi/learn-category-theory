# Lesson 3: Functors — Maps Between Categories

> Leinster, *Basic Category Theory* — Section 1.2
>
> Reference: [Glossary](https://edenrochmansharabi.github.io/learn-category-theory/reference/glossary.html) ·
> [Interactive version (with quizzes)](https://edenrochmansharabi.github.io/learn-category-theory/lessons/0003-functors.html)

---

## Why Functors?

En la Leccion 1, definimos las **categories**: mundos de objetos y morphisms con composicion asociativa e identidades. En la Leccion 2, vimos que las categorias estan en *todas partes* — grupos, monoides, preordenes, categorias discretas, categorias opuestas. Ahora la pregunta natural:

**¿Como se relacionan diferentes categorias entre si?**

Ya hemos visto este patron antes. Cada vez que inventamos un nuevo tipo de estructura matematica, la siguiente pregunta es: "¿cuales son los mapas entre estas estructuras?"

- Cuando teniamos **conjuntos**, preguntamos "¿cuales son los mapas entre conjuntos?" La respuesta: **funciones**.
- Cuando teniamos **grupos**, preguntamos "¿cuales son los mapas entre grupos?" La respuesta: **homomorfismos** — funciones que preservan la operacion del grupo.
- Cuando teniamos **espacios vectoriales**, preguntamos "¿cuales son los mapas entre espacios vectoriales?" La respuesta: **mapas lineales** — funciones que preservan la suma y el escalamiento.

Ahora tenemos **categorias**. Son objetos matematicos con estructura (objetos, morphisms, composicion, identidades). Entonces debemos preguntar:

**"¿Cuales son los mapas entre categorias?"**

La respuesta es: **functors** (funtores). Un functor es un mapa de una categoria a otra que **preserva toda la estructura** — objetos, morphisms, composicion e identidades. Es una "traduccion sistematica" entre dos mundos matematicos.

Y aqui es donde la teoria de categorias empieza a mostrar su verdadero poder. Los functors nos permiten **conectar** areas de las matematicas que parecen completamente diferentes. Son los "puentes" entre mundos.

> **Historical note — Why category theory was invented**
>
> Las categorias, los functors, y las natural transformations fueron inventados en la decada de 1940 por Samuel Eilenberg y Saunders Mac Lane. Su motivacion original era definir con precision que significa que un mapa sea "natural" (natural transformation — que veremos en la Leccion 4). Pero para definir "natural transformation", necesitaban primero definir "functor", y para definir "functor" necesitaban definir "category". Asi que toda la teoria se construyo de abajo hacia arriba, con el objetivo final de hacer precisa una idea intuitiva.
>
> Es como construir un rascacielos: las categorias son los cimientos, los functors son la estructura, y las natural transformations son el edificio que querian construir desde el principio.

---

## Building the Definition — Piece by Piece

Supongamos que tenemos dos categorias $\mathscr{A}$ y $\mathscr{B}$. Un functor $F: \mathscr{A} \to \mathscr{B}$ es un "mapa" de la primera a la segunda. ¿Que necesita hacer? Recordemos que una categoria consiste en objetos, morphisms, composicion e identidades. El functor debe "traducir" cada uno de estos ingredientes:

### Piece 1: A function on objects

A cada objeto $A$ de la categoria $\mathscr{A}$, el functor asigna un objeto $F(A)$ en la categoria $\mathscr{B}$.

**Intuicion:** el functor traduce las "cosas" de un mundo a las "cosas" del otro. Si $\mathscr{A}$ es el mundo de los grupos y $\mathscr{B}$ es el mundo de los conjuntos, el functor toma un grupo y le asigna un conjunto.

### Piece 2: A function on morphisms

A cada morphism $f: A \to A'$ en $\mathscr{A}$, el functor asigna un morphism $F(f): F(A) \to F(A')$ en $\mathscr{B}$.

**Observa algo crucial:** si $f$ va de $A$ a $A'$ en $\mathscr{A}$, entonces $F(f)$ va de $F(A)$ a $F(A')$ en $\mathscr{B}$. Los dominios y codominios se traducen correctamente. El functor no solo traduce objetos y flechas por separado — traduce *las conexiones* de forma coherente.

**Intuicion:** el functor traduce tambien las "relaciones" entre cosas. No basta con traducir los sustantivos de un idioma; hay que traducir tambien los verbos, y hacerlo de forma consistente.

### Piece 3 (Axiom): Preservation of composition

Si tenemos morphisms $A \xrightarrow{f} A' \xrightarrow{g} A''$ en $\mathscr{A}$, entonces:

$$F(g \circ f) = F(g) \circ F(f)$$

**¿Que dice esto?** Que hay dos maneras de ir de $A$ a $A''$ y traducir:

1. **Componer primero, traducir despues:** componer $f$ y $g$ en $\mathscr{A}$ (obteniendo $g \circ f$) y luego aplicar $F$ para obtener $F(g \circ f)$ en $\mathscr{B}$.
2. **Traducir primero, componer despues:** aplicar $F$ a cada morphism por separado (obteniendo $F(f)$ y $F(g)$ en $\mathscr{B}$) y luego componerlos alli: $F(g) \circ F(f)$.

Ambas maneras dan el mismo resultado. El functor "respeta" la composicion.

> **Programming analogy**
>
> Imagina que tienes dos APIs y un "adaptador" entre ellas. El axioma de composicion dice que si encadenas dos llamadas en la API original y luego traduces el resultado, obtienes lo mismo que si traduces cada llamada y las encadenas en la API destino. Es una garantia de **consistencia**: el adaptador no introduce errores al convertir operaciones compuestas.

### Piece 4 (Axiom): Preservation of identities

Para cada objeto $A$ de $\mathscr{A}$:

$$F(1_A) = 1_{F(A)}$$

**¿Que dice esto?** Que "no hacer nada" en $\mathscr{A}$ se traduce a "no hacer nada" en $\mathscr{B}$. El morphism identidad de $A$ se mapea al morphism identidad de $F(A)$.

Esto es natural: si traduces la frase "quedate quieto" del espanol al ingles, deberias obtener "stay still", no "da tres pasos al norte". Traducir la inaccion debe dar inaccion.

### Visualizing a functor

Aqui hay un diagrama que muestra como un functor $F$ traduce una composicion. A la izquierda esta la categoria $\mathscr{A}$, a la derecha la categoria $\mathscr{B}$:

```
  Category A                   F                Category B
+----------------+        ========>       +------------------+
|                |                        |                  |
|   A --f--> A'  |                        | F(A) -F(f)-> F(A')|
|   |         |  |                        |  |            |  |
|   |  g o f  g  |                        |  | F(g o f)  F(g)|
|   |         |  |                        |  |            |  |
|   v         v  |                        |  v            v  |
|      A''       |                        |     F(A'')       |
|                |                        |                  |
+----------------+                        +------------------+

Axiom: F(g o f) = F(g) o F(f)  --  the triangle on the right commutes.
```

El axioma de composicion dice que el triangulo de la derecha conmuta: $F(g \circ f) = F(g) \circ F(f)$. El functor "preserva" la forma del diagrama.

---

## The Formal Definition

> **Definition 1.2.1 (Functor)**
>
> Let $\mathscr{A}$ and $\mathscr{B}$ be categories. A **functor** $F: \mathscr{A} \to \mathscr{B}$ consists of:
>
> - A function on objects: for each $A \in \text{ob}(\mathscr{A})$, an object $F(A) \in \text{ob}(\mathscr{B})$;
> - A function on morphisms: for each morphism $f: A \to A'$ in $\mathscr{A}$, a morphism
>   $$F(f): F(A) \to F(A') \quad \text{in } \mathscr{B};$$
>
> satisfying:
>
> - **Preservation of composition:** for all $A \xrightarrow{f} A' \xrightarrow{g} A''$ in $\mathscr{A}$,
>   $$F(g \circ f) = F(g) \circ F(f);$$
> - **Preservation of identities:** for all $A \in \text{ob}(\mathscr{A})$,
>   $$F(1_A) = 1_{F(A)}.$$

Nota que los dos axiomas son exactamente las condiciones de "structure-preserving map". En la Leccion 1 vimos que las dos piezas fundamentales de estructura de una categoria son la composicion y las identidades. Un functor preserva exactamente esas dos cosas — nada mas y nada menos.

---

## Forgetful Functors — Learning to Forget

Los ejemplos mas faciles de functors son los que "olvidan" estructura. Esto suena raro — ¿por que querriamos olvidar informacion? Pero resulta ser extremadamente util.

### Example 1: The forgetful functor $U: \mathbf{Grp} \to \mathbf{Set}$

Recuerda de la Leccion 1: un **grupo** es un conjunto $G$ junto con una operacion (como la suma o la multiplicacion) que satisface asociatividad, tiene un elemento neutro, y cada elemento tiene inverso. Un **homomorfismo de grupos** es una funcion entre grupos que preserva la operacion: $\phi(a \cdot b) = \phi(a) \cdot \phi(b)$.

El functor $U: \mathbf{Grp} \to \mathbf{Set}$ toma un grupo y "olvida" que es un grupo, recordando solo el conjunto subyacente:

- **En objetos:** $U(G, \cdot) = G$ — toma un grupo y devuelve su conjunto de elementos, ignorando la operacion.
- **En morphisms:** $U(\phi) = \phi$ — toma un homomorfismo y lo trata como una funcion ordinaria, olvidando que preserva la operacion del grupo.

> **Concrete example — Forgetting the group structure of the integers**
>
> Considera el grupo $(\mathbb{Z}, +)$ — los numeros enteros con la suma. Al aplicar el functor de olvido:
>
> $$U(\mathbb{Z}, +) = \mathbb{Z}$$
>
> El resultado es simplemente $\mathbb{Z}$ como conjunto: la coleccion $\{\ldots, -2, -1, 0, 1, 2, \ldots\}$, pero ya no "recordamos" que podemos sumar estos numeros.
>
> Ahora considera el homomorfismo "multiplicar por 2":
>
> $$\phi: (\mathbb{Z}, +) \to (\mathbb{Z}, +), \quad \phi(n) = 2n$$
>
> (Es un homomorfismo porque $\phi(a + b) = 2(a+b) = 2a + 2b = \phi(a) + \phi(b)$.)
>
> Al aplicar $U$:
>
> $$U(\phi) = \phi: \mathbb{Z} \to \mathbb{Z}, \quad n \mapsto 2n$$
>
> Es la misma regla "$n \mapsto 2n$", pero ahora la vemos simplemente como una funcion de conjuntos. Hemos "olvidado" que preserva la suma.

**¿Por que es un functor?** Verifiquemos los dos axiomas:

- **Preserva composicion:** si $\phi: G \to H$ y $\psi: H \to K$ son homomorfismos, entonces $U(\psi \circ \phi)$ es la funcion $\psi \circ \phi$, y $U(\psi) \circ U(\phi)$ es componer las funciones $\psi$ y $\phi$. Son la misma cosa: la composicion de funciones no cambia al "olvidar" que son homomorfismos.
- **Preserva identidades:** $U(1_G)$ es la funcion identidad en $G$, que es la misma que $1_{U(G)} = 1_G$.

### Example 2: The forgetful functor $U: \mathbf{Vect}_\mathbb{R} \to \mathbf{Set}$

Recuerda: un **espacio vectorial** (sobre $\mathbb{R}$) es un conjunto de "vectores" que puedes sumar entre si y multiplicar por numeros reales. Un **mapa lineal** entre espacios vectoriales es una funcion que preserva la suma y el escalamiento: $T(u + v) = T(u) + T(v)$ y $T(cv) = cT(v)$.

El functor $U: \mathbf{Vect}_\mathbb{R} \to \mathbf{Set}$ funciona asi:

- **En objetos:** $U(V) = V$ — toma un espacio vectorial y devuelve su conjunto de vectores, olvidando que puedes sumarlos o escalarlos.
- **En morphisms:** $U(T) = T$ — toma un mapa lineal y lo trata como una funcion ordinaria, olvidando que es lineal.

> **Concrete example — Forgetting that R^2 is a vector space**
>
> Considera $\mathbb{R}^2$ como espacio vectorial: los pares $(x, y)$ donde podemos sumar $(1, 3) + (2, -1) = (3, 2)$ y escalar $5 \cdot (1, 2) = (5, 10)$.
>
> Al aplicar $U$:
>
> $$U(\mathbb{R}^2) = \mathbb{R}^2 \text{ (como conjunto)}$$
>
> El resultado es el conjunto de todos los pares de numeros reales. Pero ya no "recordamos" que podemos sumarlos o escalarlos — es solo una coleccion de pares.
>
> Y si tenemos el mapa lineal $T: \mathbb{R}^2 \to \mathbb{R}^3$ definido por $T(x, y) = (x, y, x + y)$:
>
> $$U(T): \mathbb{R}^2 \to \mathbb{R}^3, \quad (x, y) \mapsto (x, y, x + y)$$
>
> La misma regla, pero ahora vista como una funcion entre conjuntos, sin recordar que es lineal.

### Why is "forgetting" useful?

Olvidar estructura es util porque simplifica las cosas. A veces quieres ignorar los detalles extra para ver la imagen general. Si tienes un grupo complicado, a veces ayuda preguntarse: "olvidando la operacion del grupo, ¿cuantos elementos tiene el conjunto subyacente?"

> **Programming analogy — Upcasting**
>
> En programacion, esto es como **upcasting**: tratar un tipo especifico como un tipo mas general. Si tienes una clase `SortedList` que extiende `List`, puedes "olvidar" que esta ordenada y tratarla como un `List` normal. Si tu funcion solo necesita un `Iterable`, puedes "olvidar" aun mas estructura. Cada vez que haces upcasting, estas aplicando un functor de olvido:
>
> ```python
> def process(items: Iterable[int]):  # "olvida" que es un SortedList
>     for x in items:
>         print(x)
> ```
>
> El functor de olvido va del "mundo de SortedLists" al "mundo de Iterables", olvidando la propiedad de estar ordenado.

Hay muchos functors de olvido: $U: \mathbf{Grp} \to \mathbf{Set}$, $U: \mathbf{Vect}_\mathbb{R} \to \mathbf{Set}$, e incluso "olvidos parciales" — por ejemplo, un functor que toma un anillo (un conjunto con dos operaciones: suma y multiplicacion) y olvida la multiplicacion, quedandose solo con el grupo aditivo. El patron es siempre el mismo: tomas algo con mucha estructura y olvidas parte de ella.

---

## Free Functors — Building Structure from Scratch

Los functors de olvido tienen un "opuesto" intuitivo: los **free functors** (functors libres). En vez de olvidar estructura, los functors libres *anaden* estructura de la forma mas economica posible.

### The free vector space functor $F: \mathbf{Set} \to \mathbf{Vect}_\mathbb{R}$

Pregunta: dado un conjunto $S$ (sin ninguna estructura algebraica), ¿cual es el espacio vectorial mas "simple" o "economico" que podemos construir a partir de $S$?

La respuesta: el **free vector space** (espacio vectorial libre) sobre $S$, que escribimos $F(S)$. La idea es tratar los elementos de $S$ como si fueran vectores "basicos" (una base), y luego dejar que la gente sume y escale estos vectores libremente.

> **Concrete example — The free vector space on {a, b, c}**
>
> Sea $S = \{a, b, c\}$, un conjunto de tres elementos (son solo etiquetas; podrian ser colores, nombres, lo que quieras).
>
> El espacio vectorial libre $F(S)$ consiste en todas las **combinaciones lineales formales** de los elementos de $S$. Una combinacion lineal formal es una expresion de la forma:
>
> $$x_1 \cdot a + x_2 \cdot b + x_3 \cdot c \quad \text{donde } x_1, x_2, x_3 \in \mathbb{R}$$
>
> Ejemplos concretos de elementos de $F(S)$:
>
> - $3a + (-2)b + 0.5c$
> - $0a + 0b + 7c = 7c$
> - $1a + 0b + 0c = a$ (el propio $a$ es un vector en este espacio)
> - $0a + 0b + 0c = \mathbf{0}$ (el vector cero)
>
> Puedes sumar estos vectores:
>
> $$(3a + 2b) + (a - b + 4c) = 4a + b + 4c$$
>
> Y escalarlos:
>
> $$5 \cdot (3a + 2b) = 15a + 10b$$
>
> Exactamente como con vectores normales, pero usando $a$, $b$, $c$ como "ejes" en lugar de $e_1$, $e_2$, $e_3$.
>
> Como $S$ tiene 3 elementos, el espacio $F(S)$ tiene dimension 3. De hecho, $F(\{a, b, c\}) \cong \mathbb{R}^3$, donde la correspondencia es $a \leftrightarrow (1,0,0)$, $b \leftrightarrow (0,1,0)$, $c \leftrightarrow (0,0,1)$.
>
> En general: si $S$ tiene $n$ elementos, entonces $F(S) \cong \mathbb{R}^n$.

> **Concrete example — Two elements**
>
> Si $S = \{a, b\}$, entonces:
>
> $$F(\{a, b\}) = \{x \cdot a + y \cdot b : x, y \in \mathbb{R}\} \cong \mathbb{R}^2$$
>
> El espacio de todas las combinaciones lineales de $a$ y $b$, que es simplemente un plano (dos dimensiones), con $a$ y $b$ como base.

**¿Y que hace $F$ con las funciones?** Aqui es donde el functor se vuelve realmente interesante. Si tenemos una funcion $f: S \to S'$ entre conjuntos, el functor produce un mapa lineal $F(f): F(S) \to F(S')$ que "extiende $f$ linealmente":

> **Concrete example — Extending a function linearly**
>
> Sean $S = \{a, b\}$ y $S' = \{x, y, z\}$, y sea la funcion $f: S \to S'$ dada por $f(a) = x$, $f(b) = z$.
>
> El mapa lineal $F(f): F(S) \to F(S')$ extiende $f$ asi: para cualquier combinacion lineal en $F(S)$, aplica $f$ a cada "vector base" y distribuye los coeficientes:
>
> $$F(f)(3a + 2b) = 3 \cdot f(a) + 2 \cdot f(b) = 3x + 2z$$
>
> Mas generalmente:
>
> $$F(f)(r_1 a + r_2 b) = r_1 \cdot f(a) + r_2 \cdot f(b) = r_1 x + r_2 z$$
>
> Esto es un mapa lineal de $F(S) \cong \mathbb{R}^2$ a $F(S') \cong \mathbb{R}^3$, representado por la matriz:
>
> $$\begin{pmatrix} 1 & 0 \\ 0 & 0 \\ 0 & 1 \end{pmatrix}$$
>
> (La columna 1 dice a donde va $a$: al vector $(1, 0, 0) = x$. La columna 2 dice a donde va $b$: al vector $(0, 0, 1) = z$.)

**¿Por que es un functor?** Verifica:

- **Preserva composicion:** si $f: S \to S'$ y $g: S' \to S''$, extender $g \circ f$ linealmente da lo mismo que extender $f$ y luego $g$. En formulas: $F(g \circ f)(r_1 a + r_2 b) = r_1 (g \circ f)(a) + r_2 (g \circ f)(b) = r_1 g(f(a)) + r_2 g(f(b))$, que es lo mismo que $F(g)(F(f)(r_1 a + r_2 b))$.
- **Preserva identidades:** extender la funcion identidad linealmente da la identidad lineal.

### Why "free" constructions matter

El functor libre $F$ construye un espacio vectorial de la forma mas *economica* posible. Dado un conjunto $S$, el espacio $F(S)$ contiene exactamente lo que es forzado por los axiomas de espacio vectorial (suma y escalamiento) y nada mas. No se imponen relaciones extra entre los elementos.

> **Programming analogy — Wrapping data in a container**
>
> La construccion libre es como envolver datos crudos en un contenedor que anade estructura. Dado un conjunto de etiquetas {feature_1, feature_2, feature_3}, el espacio vectorial libre es como crear un `DataFrame` donde cada etiqueta se convierte en una columna — has anadido estructura algebraica (puedes sumar filas, escalarlas) a simples nombres.
>
> En machine learning, el **one-hot encoding** es exactamente la construccion libre: dado un conjunto de categorias {rojo, verde, azul}, asignas a cada una un vector base de $\mathbb{R}^3$: rojo $\to (1,0,0)$, verde $\to (0,1,0)$, azul $\to (0,0,1)$. Esto te permite hacer operaciones lineales (como promedios ponderados) con datos categoricos.

Este par de functors — el functor libre $F: \mathbf{Set} \to \mathbf{Vect}_\mathbb{R}$ y el functor de olvido $U: \mathbf{Vect}_\mathbb{R} \to \mathbf{Set}$ — estan intimamente conectados. Esta conexion tiene un nombre: son **adjoints** (adjuntos). Es uno de los conceptos mas profundos del curso, y lo estudiaremos en detalle mas adelante (Capitulo 2 de Leinster).

---

## Functors in Special Cases — Unifying Many Concepts

Esta es una de las ideas mas importantes de la leccion. En la Leccion 2 vimos que muchas estructuras conocidas son realmente categorias "disfrazadas": los grupos son categorias de un solo objeto, los preordenes son categorias con a lo sumo un morphism entre cada par de objetos. Ahora veremos que los "mapas" conocidos entre estas estructuras son realmente functors "disfrazados".

### Functors between groups = group homomorphisms

Recuerda de la Leccion 2: un **grupo** $(G, \cdot)$ se puede ver como una categoria $\mathscr{G}$ con:

- Un solo objeto (llamemoslo $\bullet$)
- Un morphism por cada elemento $g \in G$ (morphism $g: \bullet \to \bullet$)
- La composicion es la operacion del grupo: $g' \circ g = g' \cdot g$
- La identidad es el elemento neutro del grupo: $1_\bullet = e$
- Cada morphism es un isomorfismo (porque cada elemento tiene inverso)

Ahora, sean $(G, \cdot)$ y $(H, \star)$ dos grupos, vistos como categorias $\mathscr{G}$ y $\mathscr{H}$. ¿Que es un functor $F: \mathscr{G} \to \mathscr{H}$?

**En objetos:** $F$ debe enviar el unico objeto $\bullet$ de $\mathscr{G}$ al unico objeto $\bullet$ de $\mathscr{H}$. No hay eleccion aqui — solo hay un objeto en cada categoria.

**En morphisms:** $F$ asigna a cada morphism $g$ de $\mathscr{G}$ (es decir, a cada elemento $g \in G$) un morphism $F(g)$ de $\mathscr{H}$ (es decir, un elemento $F(g) \in H$). Asi que $F$ es simplemente una funcion $F: G \to H$.

**Axioma de composicion:** $F(g' \circ g) = F(g') \circ F(g)$. Pero la composicion en $\mathscr{G}$ es la operacion del grupo $G$, y la composicion en $\mathscr{H}$ es la operacion del grupo $H$. Asi que esto dice:

$$F(g' \cdot g) = F(g') \star F(g)$$

Esto es exactamente la condicion de **homomorfismo de grupos**: la funcion $F$ preserva la operacion.

**Axioma de identidades:** $F(e_G) = e_H$. (En realidad, esto ya se sigue de la condicion de homomorfismo, pero aqui viene "gratis" del axioma de functor.)

> **Example — The determinant as a functor**
>
> El determinante $\det: \text{GL}_n(\mathbb{R}) \to (\mathbb{R}\setminus\{0\}, \times)$ es un homomorfismo de grupos porque $\det(AB) = \det(A) \cdot \det(B)$. Visto como functor entre categorias de un solo objeto, simplemente dice: traduce cada "morphism" (matriz invertible) a un "morphism" (numero real no cero), preservando la composicion (multiplicacion).

> **Key insight**
>
> No tuvimos que inventar una definicion nueva de "homomorfismo de grupos". El concepto general de functor, cuando se aplica al caso particular de grupos-como-categorias, *automaticamente reproduce* la nocion de homomorfismo de grupos. El concepto de functor es mas general y lo contiene como caso particular.

### Functors between preorders = order-preserving maps

Recuerda de la Leccion 2: un **preorden** $(A, \leq)$ (un conjunto $A$ con una relacion $\leq$ que es reflexiva y transitiva) se puede ver como una categoria donde:

- Los objetos son los elementos de $A$
- Existe exactamente un morphism $a \to a'$ si $a \leq a'$, y ningun morphism si $a \not\leq a'$
- La composicion y las identidades vienen de la transitividad y reflexividad

Ahora, sean $(A, \leq)$ y $(B, \leq)$ dos preordenes, vistos como categorias. ¿Que es un functor $F$ de uno al otro?

**En objetos:** $F$ asigna a cada elemento $a \in A$ un elemento $F(a) \in B$. Es simplemente una funcion $f: A \to B$.

**En morphisms:** si existe un morphism $a \to a'$ en $(A, \leq)$ (es decir, si $a \leq a'$), entonces $F$ debe enviar ese morphism a un morphism $F(a) \to F(a')$ en $(B, \leq)$ (es decir, debe ocurrir que $F(a) \leq F(a')$). Asi que:

$$a \leq a' \implies F(a) \leq F(a')$$

Esto es exactamente la definicion de una **funcion que preserva el orden** (order-preserving map, tambien llamada funcion monotona).

> **Concrete example — An order-preserving map**
>
> Sea $A = \{1, 2, 3\}$ con el orden usual $1 \leq 2 \leq 3$, y $B = \{10, 20, 30, 40\}$ con el orden usual.
>
> La funcion $f(1) = 10$, $f(2) = 20$, $f(3) = 40$ preserva el orden:
>
> - $1 \leq 2$ y $f(1) = 10 \leq 20 = f(2)$ ✓
> - $2 \leq 3$ y $f(2) = 20 \leq 40 = f(3)$ ✓
> - $1 \leq 3$ y $f(1) = 10 \leq 40 = f(3)$ ✓
>
> Asi que $f$ es un functor entre estos preordenes vistos como categorias.
>
> En cambio, $g(1) = 30$, $g(2) = 10$, $g(3) = 40$ **no** preserva el orden: $1 \leq 2$ pero $g(1) = 30 \not\leq 10 = g(2)$. Asi que $g$ no es un functor.

Los axiomas de composicion e identidades del functor se satisfacen automaticamente aqui, porque en un preorden hay a lo sumo un morphism entre cada par de objetos — no hay nada que verificar.

### Functors between monoids = monoid homomorphisms

Recuerda de la Leccion 2: un **monoide** es como un grupo, pero sin la exigencia de inversas. Es un conjunto $M$ con una operacion asociativa y un elemento neutro. Se puede ver como una categoria con un solo objeto, donde los morphisms son los elementos de $M$.

Por el mismo razonamiento que usamos para grupos, un functor entre monoides-como-categorias es exactamente un **homomorfismo de monoides**: una funcion $f: M \to N$ tal que $f(a \cdot b) = f(a) \cdot f(b)$ y $f(e_M) = e_N$.

### The unification table

Aqui esta el resumen, que muestra el poder unificador del concepto de functor:

| Categories are... | Functors between them are... |
|---|---|
| General categories | Functors (Def. 1.2.1) |
| Groups (one-object categories with all isos) | Group homomorphisms |
| Monoids (one-object categories) | Monoid homomorphisms |
| Preorders (at most one morphism per pair) | Order-preserving maps |

**Este es el poder de la abstraccion:** un solo concepto (functor) *unifica* cuatro nociones diferentes de "mapa que preserva estructura". No necesitas recordar cuatro definiciones separadas — el concepto de functor las contiene todas. Y si manana alguien inventa un nuevo tipo de estructura que resulta ser una categoria, automaticamente sabemos que son los "mapas correctos" entre esas estructuras: son los functors.

---

## Functors in Programming

Si has trabajado con programacion funcional (Haskell, Scala, o incluso Python con `map`), ya has usado functors sin saberlo. Veamos por que.

Hay una categoria importante en programacion:

- **Objetos:** los tipos (`int`, `str`, `List[int]`, `Optional[str]`, ...)
- **Morphisms:** las funciones entre tipos (una funcion `f: A -> B`)
- **Composicion:** componer funciones: `g(f(x))`
- **Identidad:** `lambda x: x`

(Esto es esencialmente la categoria **Set**, o mas precisamente, una categoria de tipos y funciones puras.)

Un **functor en programacion** es un type constructor $F$ que:

1. **En tipos (objetos):** toma un tipo `T` y produce un nuevo tipo `F[T]`.
2. **En funciones (morphisms):** dada una funcion `f: A -> B`, produce una funcion `map(f): F[A] -> F[B]`.
3. **Preserva composicion:** `map(g . f) = map(g) . map(f)`.
4. **Preserva identidad:** `map(id) = id`.

### Example: `List` is a functor

> **Example — The List functor**
>
> **En tipos:** `List` toma un tipo `T` y produce el tipo `List[T]`.
>
> - `int` $\mapsto$ `List[int]`
> - `str` $\mapsto$ `List[str]`
>
> **En funciones:** dada `f: int -> str` (por ejemplo, `f = str`, que convierte numeros a texto), `List` la convierte en `map(f): List[int] -> List[str]`, que aplica `f` a cada elemento:
>
> ```python
> xs = [1, 2, 3]          # List[int]
> f = str                  # int -> str
> list(map(f, xs))         # ["1", "2", "3"]  -- List[str]
> ```
>
> **Preserva composicion:**
>
> ```python
> f = lambda x: x + 1     # int -> int
> g = lambda x: x * 2     # int -> int
> xs = [1, 2, 3]
>
> # Compose first, then map:
> list(map(lambda x: g(f(x)), xs))    # [4, 6, 8]
>
> # Map each, then compose:
> list(map(g, list(map(f, xs))))      # [4, 6, 8]
>
> # Same result!
> ```
>
> **Preserva identidad:**
>
> ```python
> list(map(lambda x: x, [1, 2, 3]))  # [1, 2, 3] -- no change
> ```

### Other programming functors

> **Example — Optional / Maybe is a functor**
>
> `Optional` (en Python) o `Maybe` (en Haskell) toma un tipo `T` y produce `Optional[T]` — un valor que puede ser de tipo `T` o puede ser `None`.
>
> **En tipos:** `int` $\mapsto$ `Optional[int]`.
>
> **En funciones:** si `f: A -> B`, entonces `map(f)` aplica `f` al valor si existe, y devuelve `None` si no hay valor:
>
> ```python
> def fmap(f, opt):
>     if opt is None:
>         return None
>     return f(opt)
>
> fmap(str, 42)       # "42"
> fmap(str, None)     # None
> ```
>
> Esto preserva composicion e identidad (verificalo mentalmente). Es un functor.

> **This is not just an analogy**
>
> Los functors en programacion no son una "analogia" con los functors matematicos — **son** functors matematicos. `List` es un functor de la categoria de tipos a si misma. La operacion `map` es exactamente la accion del functor sobre morphisms. Las leyes `map(g . f) = map(g) . map(f)` y `map(id) = id` son exactamente los axiomas de functor.
>
> Esto es un ejemplo perfecto de como la teoria de categorias captura patrones que aparecen en contextos muy diferentes — el mismo concepto unifica la estructura algebraica de la matematica pura con los patrones de diseno de la programacion funcional.

---

## Functors Preserve Isomorphisms

Aqui hay un resultado elegante que sale gratis de los axiomas de functor:

> **Proposition — Functors preserve isomorphisms**
>
> If $F: \mathscr{A} \to \mathscr{B}$ is a functor and $f: A \to A'$ is an isomorphism in $\mathscr{A}$, then $F(f): F(A) \to F(A')$ is an isomorphism in $\mathscr{B}$.

**Demostracion:** Si $f$ es un isomorfismo, existe $g: A' \to A$ con $g \circ f = 1_A$ y $f \circ g = 1_{A'}$. Aplicando $F$:

$$F(g \circ f) = F(1_A)$$

Por preservacion de composicion (lado izquierdo) y preservacion de identidades (lado derecho):

$$F(g) \circ F(f) = 1_{F(A)}$$

Analogamente:

$$F(f) \circ F(g) = 1_{F(A')}$$

Asi que $F(g)$ es el inverso de $F(f)$, y por tanto $F(f)$ es un isomorfismo. $\square$

**Nota:** la demostracion usa *solo* los dos axiomas de functor. No necesitamos saber nada sobre las categorias especificas. Este es un resultado completamente general.

> **What this means in practice**
>
> Si dos objetos son "esencialmente iguales" (isomorfos) en una categoria, entonces siguen siendo "esencialmente iguales" despues de aplicar cualquier functor. Los functors no pueden "romper" isomorfismos. Por ejemplo: si dos grupos son isomorfos, sus conjuntos subyacentes (aplicando el functor de olvido) tambien lo son — es decir, tienen la misma cantidad de elementos.

---

## Composition of Functors and the Category CAT

Los functors se pueden componer, exactamente como las funciones:

> **Definition — Composition of functors**
>
> If $F: \mathscr{A} \to \mathscr{B}$ and $G: \mathscr{B} \to \mathscr{C}$ are functors, then their **composite** $G \circ F: \mathscr{A} \to \mathscr{C}$ is defined by:
>
> - On objects: $(G \circ F)(A) = G(F(A))$
> - On morphisms: $(G \circ F)(f) = G(F(f))$

Esto es un functor: preserva composicion porque $F$ y $G$ la preservan, y lo mismo para identidades. (Es un buen ejercicio verificar los detalles.)

Ademas, para cada categoria $\mathscr{A}$, existe el **identity functor** $1_\mathscr{A}: \mathscr{A} \to \mathscr{A}$ que no cambia nada:

- $1_\mathscr{A}(A) = A$ para cada objeto
- $1_\mathscr{A}(f) = f$ para cada morphism

Ahora observa algo notable: tenemos "cosas" (categorias), "flechas" entre ellas (functors), la composicion es asociativa (por la misma razon que la composicion de funciones es asociativa), y hay identidades. Esto es...

> **Mind-bending observation**
>
> Las categorias y los functors forman a su vez una categoria, llamada **Cat**:
>
> | | |
> |---|---|
> | **Objects:** | Categories (all of them) |
> | **Morphisms:** | Functors between categories |
> | **Composition:** | Composition of functors |
> | **Identity:** | Identity functor $1_\mathscr{A}$ |
>
> La teoria se estudia a si misma. Las categorias son objetos en una categoria. Los functors son morphisms en una categoria. Esto parece circular, pero es perfectamente consistente y extremadamente util: podemos aplicar el razonamiento categorico a las propias categorias.

**Una analogia:** es como un diccionario que se define a si mismo. Un diccionario es un libro que contiene definiciones de palabras — y "diccionario" es una palabra que aparece en el propio diccionario. No hay paradoja: el diccionario es un ejemplo de la estructura que el mismo describe.

---

## Where This Is Going

Ahora que tenemos functors, podemos hacer la siguiente pregunta natural:

**"¿Cuales son los mapas entre functors?"**

Dos functors $F, G: \mathscr{A} \to \mathscr{B}$ pueden ser diferentes "traducciones" de la misma categoria $\mathscr{A}$ a la misma categoria $\mathscr{B}$. ¿Hay una forma sistematica de comparar estas traducciones? La respuesta es **si**, y el concepto se llama **natural transformation** (transformacion natural). Es exactamente lo que Eilenberg y Mac Lane querian definir desde el principio.

Esto sera el tema de la Leccion 4. Y una vez que tengamos natural transformations, podremos hablar de **equivalencia de categorias** (cuando dos categorias son "esencialmente iguales") y de **adjunciones** (cuando dos functors son "optimos" el uno para el otro).

---

## Reading Assignment

> **Primary source**
>
> Lee del libro de Leinster:
>
> - **Section 1.2** (pp. 16--25):
>   - Definition 1.2.1 — la definicion de functor, comparala con nuestra explicacion pieza por pieza
>   - Examples 1.2.3 — functors de olvido (forgetful functors)
>   - Examples 1.2.4 — functors libres (free functors), incluyendo el espacio vectorial libre
>   - Example 1.2.7 — functors entre grupos = homomorfismos (el caso especial que mas nos importa)
>   - Example 1.2.9 — functors entre preordenes = funciones que preservan el orden
>   - Observacion sobre la composicion de functors y la categoria **Cat**
>
> **Pon atencion especial a:** la tabla de casos especiales (grupos, monoides, preordenes). Entender como un concepto general (functor) reproduce automaticamente conceptos especificos (homomorfismo, funcion monotona) es la esencia del pensamiento categorico.
>
> **Que puedes leer por encima:** los ejemplos que involucren topologia o anillos, si no te son familiares. Los retomaremos mas adelante cuando los necesitemos.

---

*For the interactive version with quizzes, open the [rendered lesson](https://edenrochmansharabi.github.io/learn-category-theory/lessons/0003-functors.html).*
