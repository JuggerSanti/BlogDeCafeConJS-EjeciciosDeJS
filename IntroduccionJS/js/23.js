const metodopago = "efectivo";

switch(metodopago) {
    case "tarjeta": console.log("pagaste con tarjeta");
        break;
        
        case "cheque": console.log("revisaremos fondos");
        break;

        case "efectivo": console.log("pagaste con efectivo");
        break;

    default:
            console.log("no has pagado");
    break;
}