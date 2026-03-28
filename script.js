function procesar() {
    const n1 = parseInt(document.getElementById('num1').value);
    const n2 = parseInt(document.getElementById('num2').value);
    const op = document.getElementById('op').value;
    const canvas = document.getElementById('canvas');
    const exp = document.getElementById('explanation');
    const notebook = document.getElementById('notebook');

    if (isNaN(n1) || isNaN(n2)) return alert("Ingresa números");

    notebook.classList.remove('hidden');
    canvas.innerHTML = "";
    exp.innerHTML = "<strong>Procedimiento:</strong><br>";

    if (op === 'suma') resolverSuma(n1, n2);
    else if (op === 'resta') resolverResta(n1, n2);
    else if (op === 'mult') resolverMult(n1, n2);
    else if (op === 'div') resolverDiv(n1, n2);
}

function resolverSuma(a, b) {
    const s1 = a.toString(), s2 = b.toString();
    const len = Math.max(s1.length, s2.length);
    let carry = 0, carries = "", result = (a + b).toString();
    
    // Simulación de acarreo para la explicación
    for(let i=0; i<len; i++) {
        let d1 = parseInt(s1[s1.length-1-i] || 0);
        let d2 = parseInt(s2[s2.length-1-i] || 0);
        let suma = d1 + d2 + carry;
        carry = suma >= 10 ? 1 : 0;
        carries = (carry || "") + carries;
    }

    document.getElementById('canvas').innerHTML = `
        <div class="carry">${carries.padStart(result.length, ' ')}</div>
        <div>${s1.padStart(result.length, ' ')}</div>
        <div>+ ${s2.padStart(result.length - 2, ' ')}</div>
        <div class="res-line"></div>
        <div class="highlight">${result}</div>
    `;
    document.getElementById('explanation').innerHTML += "Sumamos de derecha a izquierda. Si el resultado es ≥ 10, 'llevamos' 1 a la siguiente columna.";
}

function resolverResta(a, b) {
    if (b > a) return alert("Para este ejemplo, el primer número debe ser mayor.");
    const res = a - b;
    document.getElementById('canvas').innerHTML = `
        <div>${a}</div>
        <div>- ${b}</div>
        <div class="res-line"></div>
        <div class="highlight">${res}</div>
    `;
    document.getElementById('explanation').innerHTML += "Restamos cada columna. Si el número de arriba es menor, 'pide prestado' 10 al vecino de la izquierda.";
}

function resolverMult(a, b) {
    const res = a * b;
    const s2 = b.toString();
    let parciales = "";
    
    if (s2.length > 1) {
        for(let i=0; i<s2.length; i++) {
            let p = a * parseInt(s2[s2.length-1-i]);
            parciales += `<div>${p.toString() + " ".repeat(i)}</div>`;
        }
    }

    document.getElementById('canvas').innerHTML = `
        <div>${a}</div>
        <div>× ${b}</div>
        <div class="res-line"></div>
        ${parciales}
        ${s2.length > 1 ? '<div class="res-line"></div>' : ''}
        <div class="highlight">${res}</div>
    `;
    document.getElementById('explanation').innerHTML += "Multiplicamos cada dígito del número inferior por todo el superior, desplazando un espacio a la izquierda en cada paso.";
}

function resolverDiv(a, b) {
    if (b === 0) return alert("No se puede dividir por cero");
    const cociente = Math.floor(a / b);
    const resto = a % b;
    
    document.getElementById('canvas').innerHTML = `
        <div style="text-align:left; display:inline-block">
            <div style="margin-left:40px">${cociente}</div>
            <span>${b}</span> <span style="border-left:2px solid; border-top:2px solid; padding:2px 10px">${a}</span>
            <div style="margin-left:40px" class="highlight">Residuo: ${resto}</div>
        </div>
    `;
    document.getElementById('explanation').innerHTML += "Buscamos cuántas veces cabe el divisor en el dividendo. El residuo es lo que sobra al final.";
}