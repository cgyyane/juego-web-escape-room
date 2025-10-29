# 🔐 Operación Crimson - Escape Room de Criptografía

## 📖 Historia

Año 1987. Eres el Agente Crimson, infiltrado en la organización enemiga "La Sombra Roja". Has descubierto que planean lanzar un ataque devastador en 60 minutos. Tu contacto, el Agente Fantasma, te ha dejado mensajes cifrados con la ubicación del dispositivo de desactivación. Debes descifrar cada mensaje usando el código secreto que te proporcionó antes de desaparecer.

## 🎮 Características

- **5 Desafíos Progresivos**: Cada uno más desafiante que el anterior
- **Sistema de Cifrado Propio**: Cifrado de sustitución con desplazamiento de 3 posiciones
- **Temporizador de 60 minutos**: Presión de tiempo real
- **Diseño Inmersivo**: Estética de espionaje de la Guerra Fría
- **Pistas Ocultas**: Texto oculto, lógica y observación

## 🔍 Desafíos

### 1. Mensaje Interceptado (Cifrado de Sustitución)
Usa el código de sustitución memorizado para descifrar el mensaje: **EXVFD HP FDVD**
**Respuesta**: BUSCA EN CASA

### 2. Documento Clasificado (Pista Oculta)
Examina el documento cuidadosamente. Selecciona todo el texto para revelar información oculta.
**Respuesta**: ECLIPSE

### 3. Secuencia de Seguridad (Lógica Matemática)
Descubre el patrón: 2, 5, 11, 23, ?
Patrón: (n × 2) + 1
**Respuesta**: 47

### 4. Sala de Control (Observación)
Problema clásico de lógica sobre interruptores y bombillas.
**Respuesta**: Encender dos interruptores, apagar uno después de un tiempo, verificar temperatura

### 5. Código de Desactivación (Cifrado Final)
Descifra el código final: **YLFWRULD**
**Respuesta**: VICTORIA

## 🔐 Tabla de Cifrado

\`\`\`
A → D    B → E    C → F    D → G    E → H    F → I    G → J
H → K    I → L    J → M    K → N    L → Ñ    M → O    N → P
Ñ → Q    O → R    P → S    Q → T    R → U    S → V    T → W
U → X    V → Y    W → Z    X → A    Y → B    Z → C
\`\`\`

**Método**: Desplazamiento de 3 posiciones en el alfabeto español

**Ejemplos de uso:**
- BUSCA EN CASA → EXVFD HP FDVD
- VICTORIA → YLFWRULD

## 🛠️ Tecnologías

- **HTML5**: Estructura
- **CSS3**: Diseño y animaciones
- **JavaScript**: Lógica del juego
- **Python**: Script generador de cifrados

## 🚀 Cómo Jugar

1. Abre `index.html` en tu navegador
2. Lee la historia y memoriza el código de sustitución
3. Resuelve los 5 desafíos antes de que se acabe el tiempo
4. ¡Salva el mundo!

## 🎨 Diseño

- **Colores**: Bordos (#8b0000), rojos (#ff4444), negros
- **Tipografía**: Courier New (estilo terminal/máquina de escribir)
- **Efectos**: Glitch, animaciones, sombras neón
- **Ambiente**: Documentos clasificados, estética de espionaje

## 📊 Sistema de Ranking

- ⭐⭐⭐ **Agente Legendario**: < 20 minutos
- ⭐⭐ **Agente Experto**: 20-40 minutos
- ⭐ **Agente Competente**: 40-60 minutos

## 🔧 Script Python

Usa `scripts/cipher_generator.py` para:
- Generar nuevos cifrados
- Cifrar mensajes personalizados
- Verificar descifrados

\`\`\`bash
python scripts/cipher_generator.py
\`\`\`

## 📝 Notas

- El cifrado de sustitución usa desplazamiento de 3 posiciones: cada letra se mapea a la letra 3 posiciones adelante
- Todos los mensajes deben ingresarse en MAYÚSCULAS
- El texto oculto en el Desafío 2 se revela al seleccionar todo (Ctrl+A)
- El juego es completamente funcional sin necesidad de servidor

## 🎯 Objetivo Educativo

Este escape room enseña:
- Criptografía básica (cifrado de sustitución)
- Pensamiento lógico y matemático
- Observación y atención al detalle
- Resolución de problemas bajo presión

¡Buena suerte, Agente Crimson! 🕵️

