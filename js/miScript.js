document.getElementById('btnGuardar').addEventListener("click", abonar);

function abonar(e){
    e.preventDefault();
    const monedas=parseInt (document.getElementById('monedas').value);
    const billetes=parseInt (document.getElementById('billetes').value);
    
    localStorage.setItem("monedas", monedas);
    localStorage.setItem("billetes", billetes);

    const dinero= {monedas,billetes};

    let ahorrosLocal=JSON.parse(localStorage.getItem("ahorros")) || [];
    ahorrosLocal.push(dinero);
    
    localStorage.setItem("ahorros",JSON.stringify(ahorrosLocal));
    
    let total=0;
    ahorrosLocal.forEach((ahorro)=>{
        total=total+ahorro.monedas+ahorro.billetes;
    });
    mostrarMovimientos();
}

document.getElementById('btnRetirar').addEventListener("click",retirar);

function retirar(){
    const cantidad=parseInt(document.getElementById('cantidad').value);
    
    if(isNaN(cantidad) || cantidad <= 0){
        return;
    }
    let ahorrosLocal=JSON.parse(localStorage.getItem("ahorros")) || [];
    let totalAhorros=0;
    ahorrosLocal.forEach((ahorro)=>{
        totalAhorros=totalAhorros+ahorro.monedas+ahorro.billetes;
    });
    let retirosLocal=JSON.parse(localStorage.getItem("retiros")) || [];
    let totalRetiros=0;
    retirosLocal.forEach((retiro)=>{
        totalRetiros=totalRetiros+retiro.cantidad;
    });
    
    const saldoDisponible=totalAhorros-totalRetiros;
    if(cantidad>saldoDisponible){
        return;
    }
    
    const retiro={cantidad: cantidad};
    retirosLocal.push(retiro);

    localStorage.setItem("retiros", JSON.stringify(retirosLocal));

    document.getElementById('cantidad').value="";
    mostrarMovimientos();
}

function mostrarMovimientos(){
    const lista=document.getElementById('listaMovimientos');
    const ahorros=JSON.parse(localStorage.getItem('ahorros')) || [];
    const retiros=JSON.parse(localStorage.getItem('retiros')) || [];
    
    let totalAhorros=0;
    ahorros.forEach((ahorro)=>{
        totalAhorros=totalAhorros+ahorro.monedas+ahorro.billetes;
    });
    let totalRetiros=0;
    retiros.forEach((retiro)=>{
        totalRetiros=totalRetiros+retiro.cantidad;
    });
    const saldoTotal=totalAhorros-totalRetiros;

    let tabla=`<h3>Saldo Total: $${saldoTotal}</h3>`;
    tabla+=`<table border="1">
        <tr>
            <th>Tipo</th>
            <th>Monedas</th>
            <th>Billetes</th>
            <th>Total</th>
        </tr>`;
    
    ahorros.forEach((ahorro)=>{
        const totalAhorro=ahorro.monedas+ahorro.billetes;
        tabla+=`<tr>
            <td>Ahorro</td>
            <td>$${ahorro.monedas}</td>
            <td>$${ahorro.billetes}</td>
            <td>$${totalAhorro}</td>
        </tr>`;
    });
    retiros.forEach((retiro)=>{
        tabla+=`<tr>
            <td>Retiro</td>
            <td>-</td>
            <td>-</td>
            <td>-$${retiro.cantidad}</td>
        </tr>`;
    }); 
    tabla+=`</table>`;
    lista.innerHTML=tabla;
}
document.addEventListener("DOMContentLoaded", mostrarMovimientos);



