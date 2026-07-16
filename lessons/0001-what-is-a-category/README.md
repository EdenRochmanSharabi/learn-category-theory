# Lesson 1: What Is a Category?

> Leinster, *Basic Category Theory* — Introduction + Section 1.1, Definition 1.1.1
>
> Reference: [Glossary](https://edenrochmansharabi.github.io/learn-category-theory/reference/glossary.html) ·
> [Interactive version (with quizzes)](https://edenrochmansharabi.github.io/learn-category-theory/lessons/0001-what-is-a-category.html)

---

## Why Category Theory?

Imagina que trabajas con matrices en un proyecto, y notas ciertas cosas:

- Puedes multiplicar dos matrices (si las dimensiones son compatibles) y obtener otra matriz.
- Existe la matriz identidad, que al multiplicar no cambia nada.
- La multiplicacion de matrices es asociativa: $(AB)C = A(BC)$.

Ahora piensa en funciones de Python. Las mismas cosas son ciertas:

- Puedes componer dos funciones: si `f` devuelve un `int` y `g` recibe un `int`, entonces `g(f(x))` funciona.
- Existe la funcion identidad `lambda x: x`, que no cambia nada.
- Componer tres funciones no depende de como las agrupes: `h(g(f(x)))` es lo mismo sin importar el orden de evaluacion.

Y lo mismo ocurre con transformaciones geometricas, con operaciones de un pipeline de datos, con capas de una red neuronal...

**¿Por que aparece el mismo patron en todas partes?** Porque todos estos ejemplos son instancias de la misma estructura abstracta: una **category**. La teoria de categorias estudia esta estructura, y al hacerlo nos permite:

1. **Ver conexiones ocultas** entre areas que parecen no tener nada que ver.
2. **Probar teoremas una sola vez** y aplicarlos a todos estos contextos a la vez — como escribir una funcion generica `sort<T>` en vez de `sort_ints`, `sort_strings`, etc.
3. **Entender el "por que"** detras de construcciones que parecen magicas (como por que el producto tensorial existe, o por que los monads funcionan en programacion).

> "Category theory takes a bird's eye view of mathematics. From high in the sky, details become invisible, but we can spot patterns that were impossible to detect from ground level."
> — Leinster, p. 1

### The Central Theme: Universal Properties

El libro de Leinster tiene un hilo conductor: las **universal properties**. La idea es que puedes definir un objeto matematico no diciendo *como esta construido por dentro*, sino describiendo *como se relaciona con todos los demas objetos*.

Un ejemplo concreto. Piensa en $\mathbb{R}^2$ — el plano, cuyos elementos son pares $(x, y)$. Este espacio tiene una **base estandar**: los vectores $e_1 = (1, 0)$ y $e_2 = (0, 1)$. Cualquier vector del plano se puede escribir como combinacion de estos dos: $(3, 5) = 3 \cdot e_1 + 5 \cdot e_2$.

Ahora, esta base tiene una propiedad muy especial:

> **Example — The universal property of a basis**
>
> Si quiero definir un mapa lineal $T: \mathbb{R}^2 \to W$ (donde $W$ es cualquier otro espacio vectorial), **solo necesito decidir a donde van $e_1$ y $e_2$**. Elijo dos vectores cualesquiera $w_1, w_2 \in W$, y existe *exactamente un* mapa lineal $T$ tal que $T(e_1) = w_1$ y $T(e_2) = w_2$.
>
> ¿Por que? Porque cualquier vector $(x, y) = x \cdot e_1 + y \cdot e_2$, y como $T$ es lineal:
>
> $$T(x, y) = x \cdot T(e_1) + y \cdot T(e_2) = x \cdot w_1 + y \cdot w_2$$
>
> La linealidad de $T$ *fuerza* el valor de $T$ en todos los puntos una vez que sabemos que hace con la base. Es decir: **dar un mapa lineal $\mathbb{R}^2 \to W$ es exactamente lo mismo que dar 2 vectores en $W$**.

Esta propiedad es tan fuerte que *caracteriza* a $\mathbb{R}^n$ con su base. Esto es una **universal property**: defines algo por lo que *hace*, no por lo que *es*. Para hablar de esto con precision, necesitamos el lenguaje de categorias.

---

## Building the Definition — Piece by Piece

La definicion de categoria tiene cuatro ingredientes y dos reglas. Vamos uno por uno.

### Piece 1: Objects — The "things"

Cada rama de las matematicas tiene sus "cosas de estudio": conjuntos, espacios vectoriales, grupos, grafos, tipos de datos. En una categoria, estos son los **objects** (objetos).

> **Key Insight — Objects as black boxes**
>
> En category theory, **no miramos adentro de los objetos**. Son cajas negras. Lo que importa es como se relacionan entre si, a traves de los morphisms. La "identidad" de un objeto queda determinada por sus relaciones con los demas.
>
> Una analogia: imagina una persona en una red social. No necesitas leer su biografia para saber "quien es" en la red — basta con ver con quien esta conectada y como.

### Piece 2: Morphisms — The "connections"

Entre cada par de objetos $A$ y $B$, tenemos una coleccion de **morphisms** (tambien llamados *maps*, *arrows*, o *flechas*). Un morphism $f: A \to B$ es una "flecha" que va de $A$ a $B$.

Escribimos $\mathscr{A}(A, B)$ para denotar la coleccion de todos los morphisms de $A$ a $B$. (Otras notaciones: $\text{Hom}(A, B)$, $\text{Hom}_{\mathscr{A}}(A, B)$.)

Llamamos a $A$ el **domain** (dominio) y a $B$ el **codomain** (codominio).

**¿Por que son importantes?** Los morphisms capturan la idea de *transformacion*. Toda la matematica que hacemos — y toda la computacion — consiste en transformar cosas. Los morphisms son lo mas importante de una categoria.

### Piece 3: Composition — Chaining transformations

Si tengo un morphism $f: A \to B$ y otro $g: B \to C$, puedo **componerlos** para obtener un nuevo morphism $g \circ f: A \to C$. Se lee "$g$ after $f$" — primero aplicas $f$, luego aplicas $g$.

$$A \xrightarrow{f} B \xrightarrow{g} C \quad \Longrightarrow \quad A \xrightarrow{g \circ f} C$$

**¿Por que es importante?** Porque componer es lo que hacemos todo el tiempo:

- **En programacion:** `resultado = predict(transform(clean(data)))` es una composicion de tres funciones.
- **En algebra lineal:** multiplicar dos matrices $B \cdot A$ es componer los mapas lineales que representan.
- **En una red neuronal:** la salida es $f_n(f_{n-1}(\cdots f_1(\text{input})\cdots))$ — composicion de capas.

Hay un requisito natural: **el codominio de $f$ debe coincidir con el dominio de $g$**. Esto es exactamente como el *type checking* en programacion: `g(f(x))` solo compila si el tipo de retorno de `f` coincide con el tipo de parametro de `g`.

> **Notation**
>
> La notacion $g \circ f$ se lee "de derecha a izquierda": primero $f$, luego $g$. Sigue la convencion matematica de funciones: $g(f(x))$ aplica $f$ primero. Algunos autores escriben $gf$ como abreviatura.

### Piece 4: Identity — The "do nothing" morphism

Para cada objeto $A$, existe un morphism especial $1_A: A \to A$ llamado la **identity** (identidad). Es el morphism que "no hace nada".

**¿Por que necesitamos un "no hacer nada"?**

- **Es el punto de referencia.** Para decir que algo "no cambia", necesitas poder nombrar la transformacion que no cambia nada.
- **Sin ella, no podriamos hablar de inversas.** Decir que $g$ es la inversa de $f$ significa que $g \circ f = 1_A$. Sin $1_A$, no podriamos escribir esto.
- **Aparece en todas partes:** la funcion `lambda x: x`, la matriz identidad $I_n$, la transformacion "no mover nada".

### The Two Axioms — The Rules of the Game

Solo pedimos dos reglas, y ambas son completamente naturales:

**1. Associativity:** $(h \circ g) \circ f = h \circ (g \circ f)$

Si tengo tres transformaciones encadenadas $A \xrightarrow{f} B \xrightarrow{g} C \xrightarrow{h} D$, no importa si primero compongo $f$ con $g$ y luego el resultado con $h$, o al reves. Esto nos permite escribir simplemente $h \circ g \circ f$ sin parentesis.

Ya conoces esto: $(AB)C = A(BC)$ para matrices. Y `h(g(f(x)))` no depende de como "agrupes" las funciones.

**2. Identity laws:** $f \circ 1_A = f$ y $1_B \circ f = f$ para todo $f: A \to B$

Componer con "no hacer nada" no cambia nada. Si tienes un mapa lineal $T$ y lo multiplicas por la matriz identidad $I$, obtienes $T$ de nuevo: $T \cdot I = T = I \cdot T$.

**¿Por que solo estas dos reglas?** Porque son exactamente las propiedades minimas que hacen que la composicion "funcione bien". Sin asociatividad, necesitariamos parentesis en todas partes. Sin identidad, no podriamos hablar de inversas ni de isomorfismos.

---

## The Full Definition

Ahora que entiendes cada pieza, aqui esta la definicion completa y formal:

> **Definition 1.1.1 (Category)**
>
> A **category** $\mathscr{A}$ consists of:
>
> - A collection $\text{ob}(\mathscr{A})$ of **objects**;
> - For each pair of objects $A, B$, a collection $\mathscr{A}(A, B)$ of **morphisms** from $A$ to $B$;
> - For each triple $A, B, C$, a **composition** function:
>   $$\mathscr{A}(B, C) \times \mathscr{A}(A, B) \to \mathscr{A}(A, C), \quad (g, f) \mapsto g \circ f;$$
> - For each object $A$, an **identity** morphism $1_A \in \mathscr{A}(A, A)$;
>
> satisfying:
>
> - **Associativity:** $(h \circ g) \circ f = h \circ (g \circ f)$;
> - **Identity laws:** $f \circ 1_A = f = 1_B \circ f$ for all $f \in \mathscr{A}(A, B)$.

---

## Three Categories You Already Know

Veamos tres ejemplos concretos. Para cada uno: que son los objetos, que son los morphisms, y por que la estructura de categoria es util.

### 1. **Set** — The category of sets

Un **conjunto** (set) es simplemente una coleccion de elementos: $\{1, 2, 3\}$, los numeros naturales $\mathbb{N} = \{0, 1, 2, 3, \ldots\}$, los numeros reales $\mathbb{R}$, o incluso el conjunto vacio $\emptyset$.

Una **funcion** $f: A \to B$ entre dos conjuntos asigna a cada elemento de $A$ exactamente un elemento de $B$.

| | |
|---|---|
| **Objects:** | All sets |
| **Morphisms:** | Functions between sets |
| **Composition:** | $(g \circ f)(x) = g(f(x))$ — apply $f$ first, then $g$ |
| **Identity:** | $1_A: A \to A$ defined by $1_A(x) = x$ for all $x \in A$ |

**Verification:** La composicion de funciones es asociativa ( $h(g(f(x)))$ es lo mismo sin importar el agrupamiento). Y la funcion identidad satisface $f(1_A(x)) = f(x)$ y $1_B(f(x)) = f(x)$. ✓

**¿Por que importa?** **Set** es la categoria mas basica que existe, y es el punto de partida para casi todo.

> **Programming connection**
>
> En Python o en cualquier lenguaje:
> - **Objects** ≈ tipos: `int`, `str`, `list[float]`, `bool`
> - **Morphisms** ≈ funciones: `def f(x: int) -> str` es un morphism de `int` a `str`
> - **Composition** ≈ encadenar funciones: `g(f(x))`
> - **Identity** ≈ `lambda x: x`
>
> (Esto no es exacto al 100% — en Python las funciones pueden tener side effects — pero la analogia es excelente para construir intuicion.)

### 2. **Vect**$_\mathbb{R}$ — The category of real vector spaces

> **Background — What is a vector space?**
>
> Un **vector space** (espacio vectorial) sobre los reales $\mathbb{R}$ es una coleccion de objetos llamados *vectores* que puedes:
> - **Sumar** entre si: si $u$ y $v$ son vectores, $u + v$ tambien es un vector.
> - **Multiplicar por un numero real** (escalar): si $v$ es un vector y $c$ es un numero real, $cv$ tambien es un vector.
>
> **Ejemplos concretos:**
> - $\mathbb{R}^2$ = pares de numeros reales $(x, y)$. Suma: $(1, 3) + (2, -1) = (3, 2)$. Escalamiento: $3 \cdot (1, 2) = (3, 6)$.
> - $\mathbb{R}^n$ = $n$-tuplas de numeros reales. Es el espacio donde viven los datos en ML: un vector de $n$ features es un punto en $\mathbb{R}^n$.

> **Background — What is a linear map?**
>
> Un **linear map** (mapa lineal) entre dos espacios vectoriales $V$ y $W$ es una funcion $T: V \to W$ que **respeta** las dos operaciones:
> - $T(u + v) = T(u) + T(v)$
> - $T(cv) = c \cdot T(v)$
>
> **Ejemplo concreto:** $T: \mathbb{R}^2 \to \mathbb{R}^2$ definida por $T(x, y) = (2x + y, \; 3y)$ es lineal. Cuando los espacios son $\mathbb{R}^n$ y $\mathbb{R}^m$, un mapa lineal se puede representar como una **matriz** de $m \times n$.
>
> **Ejemplo NO lineal:** $f(x, y) = (x^2, y + 1)$ no es lineal. $f(1,0) + f(1,0) = (2,2)$, pero $f(2,0) = (4, 1) \neq (2, 2)$.

| | |
|---|---|
| **Objects:** | Real vector spaces ( $\mathbb{R}$, $\mathbb{R}^2$, $\mathbb{R}^3$, $\mathbb{R}^n$, ...) |
| **Morphisms:** | Linear maps (= matrices, when the spaces are $\mathbb{R}^n$) |
| **Composition:** | Composition of linear maps (= matrix multiplication) |
| **Identity:** | $1_V: V \to V$, $v \mapsto v$ (= the identity matrix $I_n$) |

**Verification:** La composicion de dos mapas lineales es lineal. La multiplicacion de matrices es asociativa: $(AB)C = A(BC)$. Y $I_n \cdot A = A = A \cdot I_m$. ✓

**¿Por que importa verlo como categoria?** Porque nos permite comparar los espacios vectoriales con otras estructuras de forma precisa. Por ejemplo, hay una forma sistematica de "olvidar" la estructura vectorial y quedarte solo con el conjunto de elementos — eso sera un *functor* de **Vect**$_\mathbb{R}$ a **Set**. Y hay una forma de "construir" un espacio vectorial a partir de un conjunto — eso sera otro functor, en la direccion contraria. La relacion entre estos dos procesos (construir y olvidar) es una de las ideas mas importantes del curso: los *adjoints*.

> **AI/ML connection**
>
> En deep learning, cada **capa lineal** (como `nn.Linear(128, 64)` en PyTorch) es un morphism en **Vect**$_\mathbb{R}$: un mapa lineal de $\mathbb{R}^{128}$ a $\mathbb{R}^{64}$, representado por una matriz de $64 \times 128$.
>
> Una red neuronal con *solo* capas lineales (sin activaciones como ReLU o sigmoid) es simplemente una composicion de morphisms en esta categoria. Pero la composicion de mapas lineales es un mapa lineal — asi que una red sin activaciones es equivalente a una sola capa lineal. Por eso necesitamos activaciones no lineales: nos "sacan" de esta categoria y permiten representar funciones mas complejas.

### 3. **Grp** — The category of groups

> **Background — What is a group?**
>
> Un **group** (grupo) es un conjunto $G$ junto con una **operacion** que combina dos elementos para producir un tercero, y que satisface tres propiedades:
>
> 1. **Associativity:** $(a \cdot b) \cdot c = a \cdot (b \cdot c)$
> 2. **Identity element:** Existe un $e \in G$ tal que $e \cdot a = a \cdot e = a$ para todo $a$.
> 3. **Inverses:** Para cada $a \in G$, existe $a^{-1} \in G$ tal que $a \cdot a^{-1} = a^{-1} \cdot a = e$.
>
> (Nota la similitud con los axiomas de una categoria: asociatividad + identidad. Esto no es coincidencia — lo exploraremos en la Leccion 2.)

**Ejemplos concretos de grupos:**

- **$(\mathbb{Z}, +)$**: los enteros con la suma. Neutro: $0$. Inverso de $n$: $-n$.
- **$(\mathbb{R} \setminus \{0\}, \times)$**: los reales excepto cero, con multiplicacion. Neutro: $1$. Inverso de $x$: $1/x$.
- **$S_3$** (grupo de **permutaciones**): todas las formas de reordenar $\{1, 2, 3\}$. Hay $3! = 6$ permutaciones. La operacion es "aplicar una permutacion despues de otra".
- **$\text{GL}_n(\mathbb{R})$** (grupo de **matrices invertibles**): matrices de $n \times n$ con determinante no cero. La operacion es la multiplicacion de matrices.

> **Background — What is a group homomorphism?**
>
> Un **group homomorphism** $\phi: G \to H$ es una funcion entre dos grupos que **preserva la operacion**:
>
> $$\phi(a \cdot b) = \phi(a) \cdot \phi(b) \quad \text{para todos } a, b \in G$$
>
> Da lo mismo operar primero en $G$ y luego aplicar $\phi$, o aplicar $\phi$ primero y luego operar en $H$.

**Ejemplo 1 — A simple homomorphism:** $\phi: (\mathbb{Z}, +) \to (\mathbb{Z}, +)$ por $\phi(n) = 2n$. Verificamos: $\phi(a + b) = 2(a+b) = 2a + 2b = \phi(a) + \phi(b)$. ✓

**Ejemplo 2 — The determinant:** $\det: \text{GL}_n(\mathbb{R}) \to (\mathbb{R} \setminus \{0\}, \times)$. Es homomorfismo porque $\det(A \cdot B) = \det(A) \cdot \det(B)$. El determinante "traduce" multiplicacion de matrices a multiplicacion de numeros.

**Ejemplo 3 — NOT a homomorphism:** $f(n) = n + 1$ en $(\mathbb{Z}, +)$. $f(2 + 3) = 6$, pero $f(2) + f(3) = 3 + 4 = 7$. Como $6 \neq 7$, no es homomorfismo.

| | |
|---|---|
| **Objects:** | All groups |
| **Morphisms:** | Group homomorphisms (funciones que preservan la operacion) |
| **Composition:** | Composition of homomorphisms |
| **Identity:** | $1_G: G \to G$, $g \mapsto g$ |

**Verification:** Si $\phi: G \to H$ y $\psi: H \to K$ son homomorfismos, ¿es $\psi \circ \phi$ un homomorfismo? Si:

$$(\psi \circ \phi)(ab) = \psi(\phi(ab)) = \psi(\phi(a)\phi(b)) = \psi(\phi(a)) \cdot \psi(\phi(b)) = (\psi \circ \phi)(a) \cdot (\psi \circ \phi)(b) \; \checkmark$$

---

## The Pattern — And Why It Matters

En los tres ejemplos vimos el mismo patron:

1. **Objects**: cosas con cierta estructura (conjuntos, espacios vectoriales, grupos)
2. **Morphisms**: transformaciones que preservan esa estructura (funciones, mapas lineales, homomorfismos)
3. La composicion es **asociativa** y existe una **identidad**

**Cualquier resultado que se demuestre usando solo los axiomas de categoria se aplica a todas las categorias a la vez.** Lo pruebas una vez, y obtienes tres (o trescientos) teoremas gratis.

Pero Leinster enfatiza algo sorprendente: hay categorias donde los objetos **no son conjuntos** y los morphisms **no son funciones**. Veremos ejemplos en la Leccion 2 — por ejemplo, que todo grupo se puede ver *como una categoria* (con un solo objeto), y que todo orden (como $\leq$ en los numeros reales) se puede ver como una categoria.

> "The objects of a category need not be remotely like sets. The maps in a category need not be remotely like functions."
> — Leinster, p. 13

---

## Isomorphisms — When Are Two Things "The Same"?

Una de las preguntas mas fundamentales en matematicas es: ¿cuando podemos decir que dos objetos son "esencialmente iguales"?

Primero, un poco de vocabulario sobre funciones:

> **Background — Three types of functions**
>
> Sea $f: A \to B$ una funcion entre conjuntos:
>
> - **Injective** (inyectiva): elementos distintos van a parar a sitios distintos. Si $f(x) = f(y)$, entonces $x = y$. *Ejemplo:* $f(n) = 2n$ es inyectiva.
> - **Surjective** (sobreyectiva): todo elemento de $B$ es alcanzado. Para todo $b \in B$, existe algun $a \in A$ con $f(a) = b$. *Ejemplo:* $f(n) = n \mod 2$ es sobreyectiva.
> - **Bijective** (biyectiva): inyectiva *y* sobreyectiva. Cada elemento de $B$ viene de exactamente un elemento de $A$. Existe una **funcion inversa** $g: B \to A$.

Ahora la definicion general:

> **Definition 1.1.4 (Isomorphism)**
>
> A morphism $f: A \to B$ in a category $\mathscr{A}$ is an **isomorphism** if there exists a morphism $g: B \to A$ such that:
>
> $$g \circ f = 1_A \quad \text{and} \quad f \circ g = 1_B.$$
>
> We call $g$ the **inverse** of $f$ and write $g = f^{-1}$. If an isomorphism exists, we write $A \cong B$.

**¿Que dice esto intuitivamente?** Que puedes ir de $A$ a $B$ y volver a $A$ sin perder nada: el viaje de ida y vuelta te deja exactamente donde empezaste. Es una transformacion perfectamente reversible.

La misma definicion captura ideas muy diferentes dependiendo de la categoria:

| Category | "Isomorphism" means... | In plain language |
|----------|----------------------|-------------------|
| **Set** | Bijective function | Los conjuntos tienen "la misma cantidad" de elementos |
| **Vect**$_\mathbb{R}$ | Invertible linear map | Los espacios tienen la misma dimension |
| **Grp** | Bijective homomorphism | Los grupos tienen exactamente la misma estructura |

Category theory nos ensena que la pregunta correcta no es "¿son $A$ y $B$ iguales?" sino "¿son $A$ y $B$ isomorfos?". En programacion, esto es como decir que dos implementaciones de la misma interfaz son "iguales" si hacen lo mismo, aunque el codigo sea completamente diferente.

---

## Commutative Diagrams — Equations Made Visual

En teoria de categorias, las ecuaciones siempre hablan de *caminos*: "componer estas flechas da lo mismo que componer estas otras". Los **commutative diagrams** hacen esto visual.

Un diagrama **commutes** (conmuta) cuando todos los caminos entre los mismos dos objetos dan el mismo composite:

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

Conmutar significa: $g \circ f = j \circ h$.

- **Camino de arriba:** $A \xrightarrow{f} B \xrightarrow{g} D$, composite = $g \circ f$
- **Camino de abajo:** $A \xrightarrow{h} C \xrightarrow{j} D$, composite = $j \circ h$

**¿Por que son utiles?** Porque hacen visible la estructura de las ecuaciones. Muchas demostraciones en category theory consisten en "perseguir el diagrama" (*diagram chasing*): seguir las flechas y verificar que todos los caminos dan lo mismo.

**Ejemplo concreto en Vect:** si tienes un mapa lineal $T$ y cambias de base usando una matriz invertible $P$, la misma transformacion se expresa como $T' = P \circ T \circ P^{-1}$. La formula de cambio de base es un diagrama conmutativo.

---

## Where This Is Going

Ahora que tenemos el vocabulario basico, este es el camino que seguiremos:

1. **Leccion 2**: Categorias sorprendentes — un grupo *es* una categoria, un orden *es* una categoria. El concepto es mas flexible de lo que parece.
2. **Functors** (Sec. 1.2): "mapas entre categorias". Si una categoria es un mundo, un functor es una traduccion sistematica entre mundos que preserva toda la estructura.
3. **Natural transformations** (Sec. 1.3): "mapas entre functors" — comparar dos traducciones diferentes. Esto es lo que Eilenberg y Mac Lane querian definir cuando inventaron la teoria en los anos 1940.
4. **Adjoints** (Ch. 2): la joya de la corona — pares de functors que son "optimos" el uno para el otro.
5. **Universal properties** (throughout): la idea central que lo unifica todo.

Cada paso construye sobre el anterior. La leccion de hoy es el cimiento.

---

## Reading Assignment

Lee del libro de Leinster:

- **Introduction** (pp. 1–8): lee con atencion los Examples 0.1 (el conjunto con un elemento) y 0.4 (universal property de bases de espacios vectoriales). Los demas ejemplos puedes leerlos por encima.
- **Section 1.1** (pp. 10–16):
  - Definition 1.1.1 — leela dos veces, comparando con nuestra explicacion pieza por pieza
  - Remark 1.1.2 — notacion y diagramas conmutativos
  - Examples 1.1.3 (a) **Set**, (b) **Grp**, (d) **Vect** — los tres que vimos aqui
  - Definition 1.1.4 — isomorphisms
  - Examples 1.1.8 — categorias "pequenas" (aperitivo de la Leccion 2)

**Que puedes saltar por ahora:** Example 1.1.3 (c) sobre anillos, 1.1.3 (e) sobre espacios topologicos, y Example 1.1.7 sobre homeomorfismos.

---

*For the interactive version with quizzes, open the [rendered lesson](https://edenrochmansharabi.github.io/learn-category-theory/lessons/0001-what-is-a-category.html).*
