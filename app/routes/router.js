const express = require("express");
const router = express.Router();
 
router.get("/", (req, res) => {
    res.render("pages/index", { resultado: null, erro: null });
});
 
router.post("/calcular", (req, res) => {
    const { nome, cpf, valor } = req.body;
 
    if (!nome || nome.trim().length < 3) {
        return res.render("pages/index", {
            erro: "Nome deve ter pelo menos 3 caracteres.",
            resultado: null
        });
    }
 
    if (!cpf || cpf.replace(/\D/g, "").length !== 11) {
        return res.render("pages/index", {
            erro: "CPF deve conter 11 dígitos.",
            resultado: null
        });
    }
 
    const valorCompra = parseFloat(valor);
 
    if (isNaN(valorCompra) || valorCompra <= 0) {
        return res.render("pages/index", {
            erro: "Valor da compra inválido.",
            resultado: null
        });
    }
 
    let percentual = 0;
 
    if (valorCompra <= 100) {
        percentual = 2;
    } else if (valorCompra <= 500) {
        percentual = 7;
    } else if (valorCompra <= 1500) {
        percentual = 12;
    } else {
        percentual = 18;
    }
 
    const valorDesconto = valorCompra * percentual / 100;
    const valorFinal = valorCompra - valorDesconto;
 
    res.render("pages/index", {
        erro: null,
        resultado: {
            nome,
            cpf,
            valorCompra,
            percentual,
            valorDesconto,
            valorFinal
        }
    });
});
 
module.exports = router;
 